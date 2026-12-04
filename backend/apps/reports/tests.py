from django.test import TestCase
from rest_framework.test import APIClient
from apps.accounts.models import User
from apps.products.models import Product
from apps.inventory.models import ProductBatch
from apps.orders.models import Order


class ReportsViewTests(TestCase):
    def setUp(self):
        self.client = APIClient()
        # create users
        self.admin = User.objects.create_user(username='admin', password='pass', role='ADMIN')
        self.staff = User.objects.create_user(username='staff', password='pass', role='STAFF')

        for name, category, price, stock in (
            ("A", Product.Category.HUMAN, 10, 5),
            ("B", Product.Category.HUMAN, 20, 20),
            ("C", Product.Category.OTC, 5, 0),
        ):
            product = Product.objects.create(name=name, category=category)
            ProductBatch.objects.create(
                product=product,
                batch_number=f"{name}-001",
                purchase_price=price,
                selling_price=price,
                mrp=price,
                quantity=stock,
            )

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
        self.assertEqual(data['total_stock'], 25)
        self.assertEqual(data['low_stock_count'], 2)
        # total_sales should match the Order.total_amount sum
        self.assertEqual(float(data['total_sales']), 150.0)

    def test_staff_forbidden(self):
        self.client.force_authenticate(user=self.staff)
        resp = self.client.get(self.url)
        self.assertEqual(resp.status_code, 403)

    def test_unauthenticated_unauthorized(self):
        resp = self.client.get(self.url)
        self.assertEqual(resp.status_code, 401)
