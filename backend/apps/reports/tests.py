from django.test import TestCase
from rest_framework.test import APIClient
from django.urls import reverse
from apps.accounts.models import User
from apps.products.models import Product
from apps.orders.models import Order


class ReportsViewTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        # create users
        self.admin = User.objects.create_user(username='admin', password='pass', role='ADMIN')
        self.staff = User.objects.create_user(username='staff', password='pass', role='STAFF')

        # create some products
        Product.objects.create(name='A', category='human', price=10, stock=5)
        Product.objects.create(name='B', category='human', price=20, stock=20)
        Product.objects.create(name='C', category='otc', price=5, stock=0)

        # create an order with total_amount
        Order.objects.create(total_amount=150)

        self.url = '/api/reports/'

    def test_admin_can_access_dashboard(self):
        self.client.force_authenticate(user=self.admin)
        resp = self.client.get(self.url)
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertIn('products_count', data)
        self.assertIn('orders_count', data)
        self.assertIn('total_sales', data)
        self.assertEqual(data['products_count'], 3)
        self.assertEqual(data['orders_count'], 1)
        # total_sales should match the Order.total_amount sum
        self.assertEqual(float(data['total_sales']), 150.0)

    def test_staff_forbidden(self):
        self.client.force_authenticate(user=self.staff)
        resp = self.client.get(self.url)
        self.assertEqual(resp.status_code, 403)

    def test_unauthenticated_forbidden(self):
        resp = self.client.get(self.url)
        # permission should deny anonymous access
        self.assertEqual(resp.status_code, 403)
