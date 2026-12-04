from uuid import UUID

import requests
from django.conf import settings
from django.contrib.auth import get_user_model
from rest_framework.authentication import BaseAuthentication, get_authorization_header
from rest_framework.exceptions import APIException, AuthenticationFailed, PermissionDenied


class IdentityServiceUnavailable(APIException):
    status_code = 503
    default_detail = "Sign-in service is temporarily unavailable."


class SupabaseAuthentication(BaseAuthentication):
    def authenticate(self, request):
        parts = get_authorization_header(request).split()
        if not parts or parts[0].lower() != b"supabase":
            return None
        if len(parts) != 2 or not settings.SUPABASE_AUTH_URL:
            raise AuthenticationFailed("Supabase sign-in is unavailable.")

        try:
            access_token = parts[1].decode("ascii")
        except UnicodeDecodeError:
            raise AuthenticationFailed("Invalid Supabase session.") from None

        try:
            response = requests.get(
                f"{settings.SUPABASE_AUTH_URL}/auth/v1/user",
                headers={
                    "apikey": settings.SUPABASE_PUBLISHABLE_KEY,
                    "Authorization": f"Bearer {access_token}",
                },
                timeout=5,
                allow_redirects=False,
            )
        except requests.RequestException:
            raise IdentityServiceUnavailable() from None
        if response.status_code in (400, 401, 403):
            raise AuthenticationFailed("Invalid or expired Supabase session.")
        if response.status_code != 200:
            raise IdentityServiceUnavailable()
        try:
            identity = response.json()
            subject = UUID(identity["id"])
            email = identity["email"].strip().lower()
            confirmed = identity.get("email_confirmed_at")
        except (ValueError, KeyError, TypeError, AttributeError):
            raise AuthenticationFailed("Invalid Supabase identity.") from None
        if not email or not confirmed:
            raise AuthenticationFailed("Verify your email address before signing in.")

        users = get_user_model().objects
        user = users.filter(supabase_id=subject).first()
        if user is None:
            if users.filter(email__iexact=email).exists():
                raise PermissionDenied("This email belongs to an existing account. Sign in with your existing username.")
            user, _ = users.get_or_create(
                supabase_id=subject,
                defaults={
                    "username": f"sb_{subject.hex}",
                    "email": email,
                    "role": "CUSTOMER",
                    "password": "!",
                },
            )
        if not user.is_active:
            raise AuthenticationFailed("This account is inactive.")
        return user, None

    def authenticate_header(self, request):
        return "Supabase" if get_authorization_header(request).lower().startswith(b"supabase ") else "Bearer"
