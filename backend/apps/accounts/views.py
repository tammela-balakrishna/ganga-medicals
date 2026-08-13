from django.contrib.auth import get_user_model
from django.contrib.auth.tokens import default_token_generator
from django.core.mail import send_mail

from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import AllowAny, IsAuthenticated
from rest_framework.response import Response

from .permissions import IsAdminOrSuper
from .serializers import (
    RegisterSerializer,
    UserSerializer,
)


User = get_user_model()


class UserViewSet(viewsets.ModelViewSet):
    """
    User management and authentication-related endpoints.

    Public:
        POST /users/

    Authenticated:
        GET /users/me/

    Admin:
        GET    /users/
        PATCH  /users/<id>/
        PUT    /users/<id>/
        DELETE /users/<id>/

    Password reset:
        POST /users/reset_password/
        POST /users/reset_password_confirm/
    """

    queryset = User.objects.all()

    serializer_class = UserSerializer


    # =====================================================
    # PERMISSIONS
    # =====================================================

    def get_permissions(self):

        # Public registration
        if self.action == 'create':
            return [
                AllowAny()
            ]


        # Current logged-in user
        if self.action == 'me':
            return [
                IsAuthenticated()
            ]


        # Password reset request
        if self.action == 'reset_password':
            return [
                AllowAny()
            ]


        # Password reset confirmation
        if self.action == 'reset_password_confirm':
            return [
                AllowAny()
            ]


        # All other user-management operations
        # require ADMIN / SUPER_ADMIN.
        return [
            IsAdminOrSuper()
        ]


    # =====================================================
    # SERIALIZER
    # =====================================================

    def get_serializer_class(self):

        if self.action == 'create':
            return RegisterSerializer

        return UserSerializer


    # =====================================================
    # REGISTRATION
    # =====================================================

    def create(self, request, *args, **kwargs):
        """
        Public user registration.

        The role is controlled by RegisterSerializer
        and cannot be supplied by the frontend.
        """

        serializer = self.get_serializer(
            data=request.data
        )

        serializer.is_valid(
            raise_exception=True
        )

        user = serializer.save()

        response_serializer = UserSerializer(
            user
        )

        return Response(
            response_serializer.data,
            status=status.HTTP_201_CREATED
        )


    # =====================================================
    # CURRENT USER
    # =====================================================

    @action(
        detail=False,
        methods=['get'],
        permission_classes=[
            IsAuthenticated
        ],
        url_path='me',
    )
    def me(self, request):
        """
        Return the currently authenticated user.
        """

        serializer = UserSerializer(
            request.user
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK
        )


    # =====================================================
    # PASSWORD RESET REQUEST
    # =====================================================

    @action(
        detail=False,
        methods=['post'],
        permission_classes=[
            AllowAny
        ],
        url_path='reset_password',
    )
    def reset_password(self, request):
        """
        Request a password reset.

        POST:
            /api/auth/users/reset_password/

        Body:
            {
                "email": "user@example.com"
            }

        For security, the same response is returned
        whether or not the email exists.
        """

        email = (
            request.data.get('email')
            or ''
        ).strip().lower()


        if not email:

            return Response(
                {
                    'email': [
                        'Email address is required.'
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST
            )


        user = User.objects.filter(
            email__iexact=email,
            is_active=True,
        ).first()


        if user:

            token = default_token_generator.make_token(
                user
            )

            uid = user.pk


            # Development-friendly reset URL.
            #
            # Later, change this to your deployed
            # frontend URL.

            frontend_url = (
                'http://localhost:5173'
            )


            reset_url = (
                f'{frontend_url}'
                f'/reset-password/'
                f'{uid}/'
                f'{token}/'
            )


            try:

                send_mail(
                    subject='Ganga Medicals - Password Reset',
                    message=(
                        'You requested a password reset '
                        'for your Ganga Medicals account.\n\n'
                        f'Reset your password using this link:\n'
                        f'{reset_url}\n\n'
                        'If you did not request this, '
                        'you can safely ignore this email.'
                    ),
                    from_email=None,
                    recipient_list=[
                        user.email
                    ],
                    fail_silently=False,
                )

            except Exception as error:

                print(
                    'Password reset email error:',
                    error
                )


        # Do not reveal whether an account exists.
        return Response(
            {
                'detail': (
                    'If an account exists for this '
                    'email address, a password reset '
                    'link has been sent.'
                )
            },
            status=status.HTTP_200_OK
        )


    # =====================================================
    # PASSWORD RESET CONFIRMATION
    # =====================================================

    @action(
        detail=False,
        methods=['post'],
        permission_classes=[
            AllowAny
        ],
        url_path='reset_password_confirm',
    )
    def reset_password_confirm(
        self,
        request
    ):
        """
        Confirm password reset.

        POST:
            /api/auth/users/reset_password_confirm/

        Body:
            {
                "uid": 1,
                "token": "...",
                "new_password": "..."
            }
        """

        uid = request.data.get('uid')
        token = request.data.get('token')
        new_password = request.data.get(
            'new_password'
        )


        # -------------------------------------------------
        # Validate required fields
        # -------------------------------------------------

        if not uid:

            return Response(
                {
                    'uid': [
                        'UID is required.'
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST
            )


        if not token:

            return Response(
                {
                    'token': [
                        'Reset token is required.'
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST
            )


        if not new_password:

            return Response(
                {
                    'new_password': [
                        'New password is required.'
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST
            )


        # -------------------------------------------------
        # Password length
        # -------------------------------------------------

        if len(new_password) < 8:

            return Response(
                {
                    'new_password': [
                        'Password must contain at least '
                        '8 characters.'
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST
            )


        # -------------------------------------------------
        # Find user
        # -------------------------------------------------

        try:

            user = User.objects.get(
                pk=uid
            )

        except User.DoesNotExist:

            return Response(
                {
                    'detail': (
                        'Invalid password reset request.'
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )


        # -------------------------------------------------
        # Validate token
        # -------------------------------------------------

        if not default_token_generator.check_token(
            user,
            token
        ):

            return Response(
                {
                    'detail': (
                        'Invalid or expired password '
                        'reset token.'
                    )
                },
                status=status.HTTP_400_BAD_REQUEST
            )


        # -------------------------------------------------
        # Change password
        # -------------------------------------------------

        user.set_password(
            new_password
        )

        user.save(
            update_fields=[
                'password'
            ]
        )


        return Response(
            {
                'detail': (
                    'Password has been reset successfully.'
                )
            },
            status=status.HTTP_200_OK
        )