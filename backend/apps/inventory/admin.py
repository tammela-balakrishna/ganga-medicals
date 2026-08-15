from django.contrib import admin

from .models import ProductBatch, StockTransaction


@admin.register(ProductBatch)
class ProductBatchAdmin(admin.ModelAdmin):
    list_display = (
        "product",
        "batch_number",
        "quantity",
        "purchase_price",
        "mrp",
        "selling_price",
        "manufacturing_date",
        "expiry_date",
        "is_active",
        "stock_status",
    )

    list_filter = (
        "is_active",
        "expiry_date",
        "product__category",
    )

    search_fields = (
        "product__name",
        "batch_number",
    )

    ordering = (
        "expiry_date",
        "product__name",
    )

    list_per_page = 25

    readonly_fields = (
        "created_at",
        "updated_at",
    )

    def stock_status(self, obj):
        if obj.quantity == 0:
            return "Out of Stock"

        if obj.is_low_stock:
            return "Low Stock"

        return "In Stock"

    stock_status.short_description = "Stock Status"


@admin.register(StockTransaction)
class StockTransactionAdmin(admin.ModelAdmin):
    list_display = (
        "batch",
        "transaction_type",
        "quantity",
        "reference",
        "created_at",
    )

    list_filter = (
        "transaction_type",
        "created_at",
    )

    search_fields = (
        "batch__batch_number",
        "batch__product__name",
        "reference",
    )

    ordering = (
        "-created_at",
    )

    list_per_page = 50

    readonly_fields = (
        "created_at",
        "updated_at",
    )