from rest_framework import serializers
from .models import Product
from apps.inventory.models import ProductBatch


class ProductSerializer(serializers.ModelSerializer):
    price = serializers.DecimalField(max_digits=10, decimal_places=2, read_only=True, allow_null=True)
    stock = serializers.IntegerField(read_only=True)
    category = serializers.ChoiceField(
        choices=Product.Category.choices,
        required=False,
        default=Product.Category.HUMAN,
    )

    class Meta:
        model = Product
        fields = "__all__"


class CatalogBatchSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductBatch
        fields = ("id", "batch_number", "expiry_date", "quantity", "selling_price", "mrp")


class ProductDetailSerializer(ProductSerializer):
    batches = serializers.SerializerMethodField()

    def get_batches(self, product):
        batches = product.batches.filter(is_active=True, quantity__gt=0)
        return CatalogBatchSerializer(
            [batch for batch in batches if not batch.is_expired],
            many=True,
        ).data
