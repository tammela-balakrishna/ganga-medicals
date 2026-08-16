class OrderSerializer(serializers.ModelSerializer):

    items = OrderItemSerializer(many=True)

    class Meta:
        model = Order

        fields = (
            "id",
            "customer_name",
            "customer_phone",
            "status",
            "payment_method",
            "subtotal",
            "discount",
            "total_amount",
            "items",
            "prescription",
        )

        read_only_fields = (
            "id",
            "status",
            "subtotal",
            "total_amount",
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
            and request.user
            and request.user.is_authenticated
        ):
            validated_data["created_by"] = request.user

        order = Order.objects.create(
            **validated_data
        )

        subtotal = 0

        for item in items_data:

            product = item["product"]
            batch = item["batch"]
            quantity = item["quantity"]

            batch = (
                ProductBatch.objects
                .select_for_update()
                .select_related("product")
                .get(pk=batch.pk)
            )

            if batch.product_id != product.id:
                raise serializers.ValidationError(
                    "Batch does not belong to product."
                )

            if not batch.is_active:
                raise serializers.ValidationError(
                    f"Batch {batch.batch_number} is inactive."
                )

            if batch.quantity < quantity:
                raise serializers.ValidationError(
                    f"Insufficient stock in batch "
                    f"{batch.batch_number}."
                )

            unit_price = (
                item.get("unit_price")
                or batch.selling_price
            )

            batch.quantity -= quantity

            batch.save(
                update_fields=[
                    "quantity",
                    "updated_at",
                ]
            )

            OrderItem.objects.create(
                order=order,
                product=product,
                batch=batch,
                quantity=quantity,
                unit_price=unit_price,
            )

            StockTransaction.objects.create(
                batch=batch,
                transaction_type="sale",
                quantity=-quantity,
                reference=f"ORDER-{order.id}",
                note="Stock deducted from billing",
            )

            subtotal += unit_price * quantity

        discount = validated_data.get(
            "discount",
            0,
        ) or 0

        total = subtotal - discount

        if total < 0:
            raise serializers.ValidationError(
                "Discount cannot exceed subtotal."
            )

        order.subtotal = subtotal
        order.total_amount = total

        order.save(
            update_fields=[
                "subtotal",
                "total_amount",
                "updated_at",
            ]
        )

        return order