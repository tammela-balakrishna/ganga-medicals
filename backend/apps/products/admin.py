from django.contrib import admin
from .models import Product


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = (
        "id",
        "name",
        "category",
        "brand",
        "requires_prescription",
    )

    list_filter = (
        "category",
        "requires_prescription",
    )

    search_fields = (
        "name",
        "brand",
    )