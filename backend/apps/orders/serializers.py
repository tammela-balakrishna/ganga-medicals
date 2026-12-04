from decimal import Decimal

from rest_framework import serializers
from django.db import transaction
from django.db.models import Q
from django.utils import timezone

from .models import Order, OrderItem
from apps.inventory.models import ProductBatch, StockTransaction
from apps.products.models import Product
from apps.products.serializers import ProductSerializer


class OrderItemSerializer(serializers.ModelSerializer):

    product = ProductSerializer(read_only=True)

    product_id = serializers.PrimaryKeyRelatedField(
        queryset=Product.objects.all(),
        source="product",
        write_only=True,
    )

    batch_id = serializers.IntegerField(min_value=1, required=False)
    batch_number = serializers.CharField(source="batch.batch_number", read_only=True, default=None)
    quantity = serializers.IntegerField(min_value=1)

    class Meta:
        model = OrderItem
        fields = (
            "id",
            "product",
            "product_id",
            "batch_id",
            "batch_number",
            "quantity",
            "unit_price",
        )

        read_only_fields = ("unit_price",)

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
            "delivery_address",
            "status",
            "payment_method",
            "subtotal",
            "discount",
            "total_amount",
            "items",
            "prescription",
        )

        read_only_fields = ("subtotal", "total_amount")
        extra_kwargs = {"discount": {"min_value": Decimal("0.00")}}

    def validate_items(self, value):

        if not value:
            raise serializers.ValidationError(
                "At least one order item is required."
            )

        return value

    def validate(self, attrs):
        request = self.context["request"]
        method = attrs.get("payment_method")
        if method == Order.PaymentMethod.RAZORPAY:
            raise serializers.ValidationError({"payment_method": "This payment method is retired."})

        if self.instance is None and (method == Order.PaymentMethod.COD or not request.user.is_admin()):
            if method not in (None, Order.PaymentMethod.COD):
                raise serializers.ValidationError({"payment_method": "Checkout accepts Cash on Delivery only."})
            if attrs.get("discount", 0):
                raise serializers.ValidationError({"discount": "Discounts are unavailable at checkout."})
            required_fields = ("customer_name", "customer_phone", "delivery_address")
            errors = {field: "This field is required for delivery." for field in required_fields if not attrs.get(field)}
            if errors:
                raise serializers.ValidationError(errors)
            attrs["payment_method"] = Order.PaymentMethod.COD
        return attrs

    @transaction.atomic
    def create(self, validated_data):

        items = validated_data.pop("items")
        request = self.context["request"]
        discount = validated_data.get("discount", Decimal("0.00"))
        validated_data["created_by"] = request.user
        validated_data["status"] = Order.Status.CREATED
        order = Order.objects.create(**validated_data)
        subtotal = Decimal("0.00")

        # Acquire batch locks in product order across concurrent bills.
        for item in sorted(items, key=lambda item: (item["product"].pk, item.get("batch_id", 0))):
            product = item["product"]
            quantity = item["quantity"]
            batches = ProductBatch.objects.select_for_update().filter(
                Q(expiry_date__isnull=True) | Q(expiry_date__gte=timezone.localdate()),
                product=product,
                is_active=True,
                quantity__gte=quantity,
            )
            if "batch_id" in item:
                batches = batches.filter(pk=item["batch_id"])
            batch = batches.order_by("pk").first()
            if batch is None:
                raise serializers.ValidationError(
                    {"items": f"No eligible batch has enough stock for {product.name}."}
                )

            batch.quantity -= quantity
            batch.save(update_fields=["quantity", "updated_at"])
            OrderItem.objects.create(
                order=order,
                product=product,
                batch=batch,
                quantity=quantity,
                unit_price=batch.selling_price,
            )
            StockTransaction.objects.create(
                batch=batch,
                order=order,
                transaction_type=StockTransaction.TransactionType.SALE,
                quantity=quantity,
                reference=str(order.pk),
            )
            subtotal += batch.selling_price * quantity

        if discount > subtotal:
            raise serializers.ValidationError({"discount": "Discount cannot exceed subtotal."})

        order.subtotal = subtotal
        order.total_amount = subtotal - discount
        order.save(update_fields=["subtotal", "total_amount", "updated_at"])
        return order
