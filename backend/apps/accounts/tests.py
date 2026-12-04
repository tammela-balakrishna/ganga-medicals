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
