from rest_framework import serializers
from django.db import models, transaction
from .models import ProductBatch, StockTransaction


class ProductBatchSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(
        source="product.name",
        read_only=True,
    )

    is_low_stock = serializers.BooleanField(
        read_only=True,
    )

    class Meta:
        model = ProductBatch
        fields = [
            "id",
            "product",
            "product_name",
            "batch_number",
            "manufacturing_date",
            "expiry_date",
            "purchase_price",
            "mrp",
            "selling_price",
            "quantity",
            "low_stock_threshold",
            "is_low_stock",
            "is_active",
            "created_at",
            "updated_at",
        ]

        read_only_fields = [
            "id",
            "product_name",
            "is_low_stock",
            "created_at",
            "updated_at",
        ]

    @transaction.atomic
    def create(self, validated_data):
        quantity = validated_data.get("quantity", 0)

        batch = ProductBatch.objects.create(
            **validated_data
        )

        if quantity > 0:
            StockTransaction.objects.create(
                batch=batch,
                transaction_type="purchase",
                quantity=quantity,
                note="Initial stock entry",
            )

        return batch

    product_name = serializers.CharField(
        source="product.name",
        read_only=True,
    )

    is_low_stock = serializers.BooleanField(
        read_only=True,
    )

    class Meta:
        model = ProductBatch
        fields = [
            "id",
            "product",
            "product_name",
            "batch_number",
            "manufacturing_date",
            "expiry_date",
            "purchase_price",
            "mrp",
            "selling_price",
            "quantity",
            "low_stock_threshold",
            "is_low_stock",
            "is_active",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "product_name",
            "is_low_stock",
            "created_at",
            "updated_at",
        ]


class StockTransactionSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(
        source="batch.product.name",
        read_only=True,
    )

    batch_number = serializers.CharField(
        source="batch.batch_number",
        read_only=True,
    )

    class Meta:
        model = StockTransaction
        fields = [
            "id",
            "batch",
            "product_name",
            "batch_number",
            "transaction_type",
            "quantity",
            "reference",
            "note",
            "created_at",
            "updated_at",
        ]
        read_only_fields = [
            "id",
            "product_name",
            "batch_number",
            "created_at",
            "updated_at",
        ]