from rest_framework import serializers
from django.db import transaction

from .models import Order, OrderItem
from apps.products.models import Product
from apps.products.serializers import ProductSerializer


class OrderItemSerializer(serializers.ModelSerializer):

    product = ProductSerializer(read_only=True)

    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(),
        source="product",
        write_only=True,
    )

    class Meta:
        model = OrderItem
        fields = (
            "id",
            "product",
            "product_id",
            "quantity",
            "unit_price",
        )

    def to_internal_value(self, data):

        normalized_data = dict(data)

        if (
            "product_id" not in normalized_data
            and "product" in normalized_data
        ):
            normalized_data["product_id"] = normalized_data["product"]

        if (
            "quantity" not in normalized_data
            and "qty" in normalized_data
        ):
            normalized_data["quantity"] = normalized_data["qty"]

        return super().to_internal_value(normalized_data)


class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order
        fields = (
            "id",
            "customer_name",
            "customer_phone",
            "status",
            "total_amount",
            "items",
            "prescription",
        )

    def validate_items(self, value):

        if not value:
            raise serializers.ValidationError(
                "At least one order item is required."
            )

        return value

    @transaction.atomic
    def create(self, validated_data):

        items_data = validated_data.pop("items")

        request = self.context.get("request")

        if (
            request
            and getattr(request, "user", None)
            and request.user.is_authenticated
        ):
            validated_data["created_by"] = request.user

        order = Order.objects.create(
            **validated_data
        )

        total = 0

        for item in items_data:

            product = item["product"]
            qty = item["quantity"]

            if qty <= 0:
                raise serializers.ValidationError(
                    f"Quantity must be greater than zero for {product.name}"
                )

            if product.stock < qty:
                raise serializers.ValidationError(
                    f"Insufficient stock for {product.name}"
                )

            product.stock -= qty

            product.save(
                update_fields=["stock"]
            )

            unit_price = (
                item.get("unit_price")
                or product.price
            )

            OrderItem.objects.create(
                order=order,
                product=product,
                quantity=qty,
                unit_price=unit_price,
            )

            total += unit_price * qty

        order.total_amount = total

        order.save(
            update_fields=["total_amount"]
        )

        return order