# from django.contrib import admin
# from .models import Product

# @admin.register(Product)
# class ProductAdmin(admin.ModelAdmin):
#     list_display = ('name', 'brand', 'category', 'price', 'stock', 'expiry_date')
#     search_fields = ('name', 'brand', 'batch_number')
from django.contrib import admin
from django.utils.html import format_html

import cloudinary.uploader

from .models import Product
from .forms import ProductAdminForm


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):

    form = ProductAdminForm

    list_display = (
        "name",
        "category",
        "brand",
        "price",
        "stock",
        "expiry_date",
        "image_preview",
    )

    list_filter = (
        "category",
        "requires_prescription",
    )

    search_fields = (
        "name",
        "brand",
        "batch_number",
    )

    ordering = ("-created_at",)

    readonly_fields = (
        "image",
        "image_preview",
    )

    fieldsets = (
        (
            "Product Information",
            {
                "fields": (
                    "name",
                    "category",
                    "brand",
                    "description",
                )
            },
        ),
        (
            "Pricing & Inventory",
            {
                "fields": (
                    "price",
                    "stock",
                    "batch_number",
                    "expiry_date",
                    "requires_prescription",
                )
            },
        ),
        (
            "Product Image",
            {
                "fields": (
                    "image_upload",
                    "image_preview",
                    "image",
                )
            },
        ),
    )

    def save_model(self, request, obj, form, change):

        uploaded_image = form.cleaned_data.get("image_upload")

        if uploaded_image:

            result = cloudinary.uploader.upload(
                uploaded_image,
                folder="ganga-medicals/products",
                resource_type="image",
            )

            obj.image = result["secure_url"]

        super().save_model(request, obj, form, change)

    @admin.display(description="Preview")
    def image_preview(self, obj):

        if not obj.image:
            return "No image"

        return format_html(
            '<img src="{}" width="80" height="80" '
            'style="object-fit:cover;border-radius:8px;" />',
            obj.image
        )