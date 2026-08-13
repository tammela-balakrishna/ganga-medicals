from django import forms
from .models import Product


class ProductAdminForm(forms.ModelForm):

    image_upload = forms.ImageField(
        required=False,
        label="Product Image"
    )

    class Meta:
        model = Product
        fields = [
            "name",
            "category",
            "brand",
            "price",
            "stock",
            "expiry_date",
            "batch_number",
            "description",
            "requires_prescription",
            "image_upload",
        ]