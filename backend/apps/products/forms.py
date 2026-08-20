from django import forms
from .models import Product


class ProductAdminForm(forms.ModelForm):
    class Meta:
        model = Product
        fields = [
            "name",
            "category",
            "brand",
            "description",
            "image",
            "requires_prescription",
        ]