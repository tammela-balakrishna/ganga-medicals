from unittest.mock import Mock, patch

from django.test import override_settings
from django.contrib.auth import get_user_model
from rest_framework.test import APITestCase


class AccountRoleTests(APITestCase):
    def sign_in(self, username, expected_role):
        response = self.client.post(
            "/api/auth/token/",
            {"username": username, "password": "Local-test-password-57"},
        )
        self.assertEqual(response.status_code, 200)
        self.client.credentials(HTTP_AUTHORIZATION=f"Bearer {response.data['access']}")
        profile = self.client.get("/api/auth/users/me/")
        self.assertEqual(profile.status_code, 200)
        self.assertEqual(profile.data["role"], expected_role)

    def test_public_signup_creates_customer_and_cannot_access_stock(self):
        response = self.client.post(
            "/api/auth/users/",
            {
                "username": "customer",
                "email": "customer@example.com",
                "password": "Local-test-password-57",
                "role": "ADMIN",
                "is_staff": True,
            },
        )
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data["role"], "CUSTOMER")
        self.sign_in("customer", "CUSTOMER")
        self.assertEqual(self.client.get("/api/inventory/").status_code, 403)
        self.assertEqual(self.client.post("/api/inventory/stock-in/", {}).status_code, 403)

    def test_staff_and_legacy_signup_use_shared_login(self):
        user_model = get_user_model()
        user_model.objects.create_user(
            "staff", password="Local-test-password-57", role="STAFF", is_staff=True
        )
        user_model.objects.create_user(
            "legacy", password="Local-test-password-57", role="STAFF"
        )
        self.sign_in("staff", "STAFF")
        self.assertEqual(self.client.get("/api/inventory/").status_code, 200)
        self.sign_in("legacy", "CUSTOMER")
        self.assertEqual(self.client.get("/api/inventory/").status_code, 403)



@override_settings(
    SUPABASE_AUTH_URL="https://example.supabase.co",
    SUPABASE_PUBLISHABLE_KEY="test-public-key",
)
class SupabaseAccountTests(APITestCase):
    subject = "dd6955f4-71e1-4508-ae47-ec31b6af23b0"

    @patch("apps.accounts.supabase_auth.requests.get")
    def test_verified_new_identity_gets_only_customer_permissions(self, get_identity):
        get_identity.return_value = Mock(status_code=200, **{"json.return_value": {
            "id": self.subject, "email": "new@example.test",
            "email_confirmed_at": "2026-12-04T10:00:00Z",
            "user_metadata": {"role": "SUPER_ADMIN"},
        }})
        self.client.credentials(HTTP_AUTHORIZATION="Supabase sample-token")
        profile = self.client.get("/api/auth/users/me/")
        self.assertEqual(profile.status_code, 200)
        self.assertEqual(profile.data["role"], "CUSTOMER")
        user = get_user_model().objects.get(supabase_id=self.subject)
        self.assertFalse(user.has_usable_password())
        self.assertFalse(user.is_staff)
        self.assertEqual(self.client.get("/api/inventory/").status_code, 403)

    @patch("apps.accounts.supabase_auth.requests.get")
    def test_existing_email_is_not_automatically_linked(self, get_identity):
        user = get_user_model().objects.create_user(
            "existing-admin", "existing@example.test", "test-password", role="ADMIN"
        )
        get_identity.return_value = Mock(status_code=200, **{"json.return_value": {
            "id": self.subject, "email": "EXISTING@example.test",
            "email_confirmed_at": "2026-12-04T10:00:00Z",
        }})
        self.client.credentials(HTTP_AUTHORIZATION="Supabase sample-token")
        self.assertEqual(self.client.get("/api/auth/users/me/").status_code, 403)
        user.refresh_from_db()
        self.assertIsNone(user.supabase_id)

    @patch("apps.accounts.supabase_auth.requests.get")
    def test_unconfirmed_identity_cannot_register(self, get_identity):
        get_identity.return_value = Mock(status_code=200, **{"json.return_value": {
            "id": self.subject, "email": "new@example.test",
        }})
        self.client.credentials(HTTP_AUTHORIZATION="Supabase sample-token")
        self.assertEqual(self.client.get("/api/auth/users/me/").status_code, 401)
        self.assertFalse(get_user_model().objects.filter(supabase_id=self.subject).exists())
