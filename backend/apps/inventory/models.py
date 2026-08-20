from django.db import models
from apps.common.models import TimeStampedModel
from apps.products.models import Product


class ProductBatch(TimeStampedModel):
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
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
    )

    mrp = models.DecimalField(
        max_digits=10,
        decimal_places=2,
    )

    selling_price = models.DecimalField(
        max_digits=10,
        decimal_places=2,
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
        ]

    def __str__(self):
        return f"{self.product.name} - {self.batch_number}"

    @property
    def is_low_stock(self):
        return self.quantity <= self.low_stock_threshold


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

    transaction_type = models.CharField(
        max_length=30,
        choices=TransactionType.choices,
    )

    quantity = models.IntegerField()

    reference = models.CharField(
        max_length=100,
        blank=True,
        null=True,
    )

    note = models.TextField(
        blank=True,
        null=True,
    )

    def __str__(self):
        return (
            f"{self.batch} - "
            f"{self.transaction_type} - "
            f"{self.quantity}"
        )