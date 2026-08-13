from rest_framework import serializers
from .models import Product


class ProductSerializer(serializers.ModelSerializer):
    category = serializers.ChoiceField(
        choices=Product.CATEGORY_CHOICES,
        required=False,
        default='human',
    )

    class Meta:
        model = Product
        fields = '__all__'
