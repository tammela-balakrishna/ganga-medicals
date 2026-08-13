import logging
import os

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


logger = logging.getLogger(__name__)

User = get_user_model()


class UserViewSet(viewsets.ModelViewSet):
    """
    User management and authentication-related endpoints.

    Public:
        POST /api/auth/users/
        POST /api/auth/users/reset_password/
        POST /api/auth/users/reset_password_confirm/

    Authenticated:
        GET /api/auth/users/me/

    Admin:
        GET    /api/auth/users/
        PATCH  /api/auth/users/<id>/
        PUT    /api/auth/users/<id>/
        DELETE /api/auth/users/<id>/
    """

    queryset = User.objects.all()
    serializer_class = UserSerializer

    # ============================================================
    # PERMISSIONS
    # ============================================================

    def get_permissions(self):
        """
        Return permissions based on the current action.
        """

        # Public registration
        if self.action == "create":
            return [AllowAny()]

        # Current logged-in user
        if self.action == "me":
            return [IsAuthenticated()]

        # Password reset request
        if self.action == "reset_password":
            return [AllowAny()]

        # Password reset confirmation
        if self.action == "reset_password_confirm":
            return [AllowAny()]

        # All other user management operations
        return [IsAdminOrSuper()]

    # ============================================================
    # SERIALIZER
    # ============================================================

    def get_serializer_class(self):
        """
        Use RegisterSerializer during registration.
        Use UserSerializer for all other actions.
        """

        if self.action == "create":
            return RegisterSerializer

        return UserSerializer

    # ============================================================
    # REGISTRATION
    # ============================================================

    def create(self, request, *args, **kwargs):
        """
        Public user registration.

        POST:
            /api/auth/users/

        Body:
            {
                "username": "...",
                "email": "...",
                "password": "..."
            }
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
            status=status.HTTP_201_CREATED,
        )

    # ============================================================
    # CURRENT USER
    # ============================================================

    @action(
        detail=False,
        methods=["get"],
        permission_classes=[IsAuthenticated],
        url_path="me",
    )
    def me(self, request):
        """
        Return the currently authenticated user.

        GET:
            /api/auth/users/me/
        """

        serializer = UserSerializer(
            request.user
        )

        return Response(
            serializer.data,
            status=status.HTTP_200_OK,
        )

    # ============================================================
    # PASSWORD RESET REQUEST
    # ============================================================

    @action(
        detail=False,
        methods=["post"],
        permission_classes=[AllowAny],
        url_path="reset_password",
    )
    def reset_password(self, request):
        """
        Request a password reset email.

        POST:
            /api/auth/users/reset_password/

        Body:
            {
                "email": "user@example.com"
            }

        Security:
            The same successful response is returned whether
            or not the email address belongs to an account.
        """

        email = (
            request.data.get("email") or ""
        ).strip().lower()

        # --------------------------------------------------------
        # Validate email
        # --------------------------------------------------------

        if not email:
            return Response(
                {
                    "email": [
                        "Email address is required."
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # --------------------------------------------------------
        # Find active user
        # --------------------------------------------------------

        user = User.objects.filter(
            email__iexact=email,
            is_active=True,
        ).first()

        # Do not reveal whether an account exists
        if not user:
            return Response(
                {
                    "detail": (
                        "If an account exists for this "
                        "email address, a password reset "
                        "link has been sent."
                    )
                },
                status=status.HTTP_200_OK,
            )

        try:
            # ----------------------------------------------------
            # Generate secure password reset token
            # ----------------------------------------------------

            token = default_token_generator.make_token(
                user
            )

            uid = user.pk

            # ----------------------------------------------------
            # Production frontend URL
            # ----------------------------------------------------

            frontend_url = os.environ.get(
                "FRONTEND_URL",
                "http://localhost:5173",
            ).rstrip("/")

            reset_url = (
                f"{frontend_url}/reset-password/"
                f"{uid}/{token}"
            )

            # ----------------------------------------------------
            # Email configuration
            # ----------------------------------------------------

            from_email = os.environ.get(
                "DEFAULT_FROM_EMAIL"
            )

            if not from_email:
                from_email = os.environ.get(
                    "EMAIL_HOST_USER"
                )

            if not from_email:
                raise RuntimeError(
                    "DEFAULT_FROM_EMAIL or "
                    "EMAIL_HOST_USER is not configured."
                )

            # ----------------------------------------------------
            # Send email
            # ----------------------------------------------------

            send_mail(
                subject="Ganga Medicals - Password Reset",
                message=(
                    "Hello,\n\n"
                    "You requested a password reset "
                    "for your Ganga Medicals account.\n\n"
                    "Reset your password using the link below:\n\n"
                    f"{reset_url}\n\n"
                    "This link is valid only for a limited "
                    "period and can only be used once.\n\n"
                    "If you did not request this password "
                    "reset, you can safely ignore this email.\n\n"
                    "Regards,\n"
                    "Ganga Medicals"
                ),
                from_email=from_email,
                recipient_list=[user.email],
                fail_silently=False,
            )

            logger.info(
                "Password reset email sent successfully "
                "for user id=%s",
                user.pk,
            )

        except Exception:
            # Log complete SMTP/configuration traceback
            # in Render logs, but don't expose details to users.
            logger.exception(
                "Password reset email failed "
                "for email=%s",
                email,
            )

            return Response(
                {
                    "detail": (
                        "Unable to send the password reset "
                        "email. Please try again later."
                    )
                },
                status=status.HTTP_500_INTERNAL_SERVER_ERROR,
            )

        # --------------------------------------------------------
        # Success
        # --------------------------------------------------------

        return Response(
            {
                "detail": (
                    "If an account exists for this "
                    "email address, a password reset "
                    "link has been sent."
                )
            },
            status=status.HTTP_200_OK,
        )

    # ============================================================
    # PASSWORD RESET CONFIRMATION
    # ============================================================

    @action(
        detail=False,
        methods=["post"],
        permission_classes=[AllowAny],
        url_path="reset_password_confirm",
    )
    def reset_password_confirm(self, request):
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

        uid = request.data.get("uid")
        token = request.data.get("token")
        new_password = request.data.get(
            "new_password"
        )

        # --------------------------------------------------------
        # Validate UID
        # --------------------------------------------------------

        if not uid:
            return Response(
                {
                    "uid": [
                        "UID is required."
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # --------------------------------------------------------
        # Validate token
        # --------------------------------------------------------

        if not token:
            return Response(
                {
                    "token": [
                        "Reset token is required."
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # --------------------------------------------------------
        # Validate new password
        # --------------------------------------------------------

        if not new_password:
            return Response(
                {
                    "new_password": [
                        "New password is required."
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        if len(new_password) < 8:
            return Response(
                {
                    "new_password": [
                        "Password must contain at least "
                        "8 characters."
                    ]
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # --------------------------------------------------------
        # Find user
        # --------------------------------------------------------

        try:
            user = User.objects.get(
                pk=uid
            )

        except User.DoesNotExist:
            return Response(
                {
                    "detail": (
                        "Invalid password reset request."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # --------------------------------------------------------
        # Validate token
        # --------------------------------------------------------

        if not default_token_generator.check_token(
            user,
            token,
        ):
            return Response(
                {
                    "detail": (
                        "Invalid or expired password "
                        "reset token."
                    )
                },
                status=status.HTTP_400_BAD_REQUEST,
            )

        # --------------------------------------------------------
        # Change password
        # --------------------------------------------------------

        user.set_password(
            new_password
        )

        user.save(
            update_fields=[
                "password"
            ]
        )

        logger.info(
            "Password reset completed successfully "
            "for user id=%s",
            user.pk,
        )

        return Response(
            {
                "detail": (
                    "Password has been reset successfully."
                )
            },
            status=status.HTTP_200_OK,
        )