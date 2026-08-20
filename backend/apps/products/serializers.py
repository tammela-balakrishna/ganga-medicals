from rest_framework import serializers
from .models import Product


class ProductSerializer(serializers.ModelSerializer):
    category = serializers.ChoiceField(
        choices=Product.Category.choices,
        required=False,
        default=Product.Category.HUMAN,
    )

    class Meta:
        model = Product
        fields = "__all__"