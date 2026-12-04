from django.core.validators import MinValueValidator
from django.db import models
from django.utils import timezone

from apps.common.models import TimeStampedModel
from apps.products.models import Product


class ProductBatch(TimeStampedModel):
    product = models.ForeignKey(
        Product,
        on_delete=models.PROTECT,
        related_name="batches",
    )

    batch_number = models.CharField(
        max_length=100,
    )

    manufacturing_date = models.DateField(
        null=True,
        blank=True,
    )

    expiry_date = models.DateField(
        null=True,
        blank=True,
    )

    purchase_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[
            MinValueValidator(0),
        ],
    )

    mrp = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[
            MinValueValidator(0),
        ],
    )

    selling_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
        validators=[
            MinValueValidator(0),
        ],
    )

    quantity = models.PositiveIntegerField(
        default=0,
    )

    low_stock_threshold = models.PositiveIntegerField(
        default=10,
    )

    is_active = models.BooleanField(
        default=True,
    )

    class Meta:
        ordering = ["expiry_date", "batch_number"]

        constraints = [
            models.UniqueConstraint(
                fields=["product", "batch_number"],
                name="unique_product_batch",
            ),

            models.CheckConstraint(
                condition=models.Q(selling_price__lte=models.F("mrp")),
                name="selling_price_lte_mrp",
            ),

            models.CheckConstraint(
                condition=models.Q(mrp__gte=0),
                name="mrp_non_negative",
            ),

            models.CheckConstraint(
                condition=models.Q(purchase_price__gte=0),
                name="purchase_price_non_negative",
            ),

            models.CheckConstraint(
                condition=models.Q(selling_price__gte=0),
                name="selling_price_non_negative",
            ),
        ]

        indexes = [
            models.Index(
                fields=["product", "is_active"],
                name="batch_product_active_idx",
            ),
            models.Index(
                fields=["expiry_date"],
                name="batch_expiry_idx",
            ),
        ]

    def __str__(self):
        return f"{self.product.name} - {self.batch_number}"

    @property
    def is_low_stock(self):
        return self.quantity <= self.low_stock_threshold

    @property
    def is_expired(self):
        if self.expiry_date is None:
            return False

        return self.expiry_date < timezone.localdate()

    @property
    def is_available(self):
        return (
            self.is_active
            and self.quantity > 0
            and not self.is_expired
        )


class StockTransaction(TimeStampedModel):

    class TransactionType(models.TextChoices):
        PURCHASE = "purchase", "Purchase"
        SALE = "sale", "Sale"
        SALE_RETURN = "sale_return", "Sale Return"
        PURCHASE_RETURN = "purchase_return", "Purchase Return"
        ADJUSTMENT = "adjustment", "Adjustment"
        EXPIRED = "expired", "Expired"
        DAMAGED = "damaged", "Damaged"

    batch = models.ForeignKey(
        ProductBatch,
        on_delete=models.PROTECT,
        related_name="stock_transactions",
    )

    order = models.ForeignKey(
        "orders.Order",
        on_delete=models.SET_NULL,
        related_name="stock_transactions",
        null=True,
        blank=True,
    )

    transaction_type = models.CharField(
        max_length=30,
        choices=TransactionType.choices,
    )

    quantity = models.PositiveIntegerField()

    reference = models.CharField(
        max_length=100,
        blank=True,
    )

    note = models.TextField(
        blank=True,
    )

    class Meta:
        ordering = ["-created_at"]

        indexes = [
            models.Index(
                fields=["batch", "transaction_type"],
                name="stock_batch_type_idx",
            ),
            models.Index(
                fields=["created_at"],
                name="stock_created_idx",
            ),
        ]

    def __str__(self):
        return (
            f"{self.batch} - "
            f"{self.transaction_type} - "
            f"{self.quantity}"
        )
