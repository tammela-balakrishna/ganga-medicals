from django.db import models
from django.conf import settings

from apps.common.models import TimeStampedModel
from apps.products.models import Product
from apps.inventory.models import ProductBatch


class Order(TimeStampedModel):

    STATUS_CHOICES = (
        ("created", "Created"),
        ("paid", "Paid"),
        ("delivered", "Delivered"),
        ("cancelled", "Cancelled"),
    )

    PAYMENT_METHOD_CHOICES = (
        ("cash", "Cash"),
        ("upi", "UPI"),
        ("card", "Card"),
        ("razorpay", "Razorpay"),
    )

    customer_name = models.CharField(
        max_length=255,
        blank=True,
        null=True,
    )

    customer_phone = models.CharField(
        max_length=20,
        blank=True,
        null=True,
    )

    created_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        null=True,
        blank=True,
    )

    status = models.CharField(
        max_length=20,
        choices=STATUS_CHOICES,
        default="created",
    )

    payment_method = models.CharField(
        max_length=20,
        choices=PAYMENT_METHOD_CHOICES,
        default="cash",
    )

    subtotal = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
    )

    discount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
    )

    total_amount = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        default=0,
    )

    prescription = models.URLField(
        blank=True,
        null=True,
    )

    def __str__(self):
        return (
            f"Order #{self.id} - "
            f"{self.status} - "
            f"{self.total_amount}"
        )


class OrderItem(models.Model):

    order = models.ForeignKey(
        Order,
        related_name="items",
        on_delete=models.CASCADE,
    )

    product = models.ForeignKey(
        Product,
        on_delete=models.PROTECT,
    )

    batch = models.ForeignKey(
        ProductBatch,
        on_delete=models.PROTECT,
        related_name="order_items",
    )

    quantity = models.PositiveIntegerField()

    unit_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    def get_total(self):
        return self.quantity * self.unit_price