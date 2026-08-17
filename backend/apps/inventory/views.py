from datetime import timedelta

from django.db import models, transaction
from django.utils import timezone

from rest_framework import status, viewsets
from rest_framework.decorators import action
from rest_framework.permissions import IsAuthenticated
from rest_framework.response import Response

from .models import ProductBatch, StockTransaction
from .serializers import (
    ProductBatchSerializer,
    StockTransactionSerializer,
)


class InventoryViewSet(viewsets.ModelViewSet):

    queryset = ProductBatch.objects.select_related(
        "product"
    ).all()

    serializer_class = ProductBatchSerializer

    permission_classes = [
        IsAuthenticated
    ]

    # =========================================================
    # STOCK IN
    # =========================================================

    @action(
        detail=False,
        methods=["post"],
        url_path="stock-in",
    )
    @transaction.atomic
    def stock_in(self, request):

        batch_id = request.data.get("batch")
        quantity = request.data.get("quantity")
        reference = request.data.get("reference")
        note = request.data.get("note")

        if not batch_id:
            return Response(
                {"detail": "Batch is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if quantity is None:
            return Response(
                {"detail": "Quantity is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            quantity = int(quantity)
        except (TypeError, ValueError):
            return Response(
                {"detail": "Quantity must be a valid number."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if quantity <= 0:
            return Response(
                {"detail": "Quantity must be greater than zero."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            batch = (
                ProductBatch.objects
                .select_for_update()
                .get(pk=batch_id)
            )
        except ProductBatch.DoesNotExist:
            return Response(
                {"detail": "Batch not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        batch.quantity += quantity

        batch.save(
            update_fields=[
                "quantity",
                "updated_at",
            ]
        )

        StockTransaction.objects.create(
            batch=batch,
            transaction_type="purchase",
            quantity=quantity,
            reference=reference,
            note=note,
        )

        return Response(
            ProductBatchSerializer(batch).data,
            status=status.HTTP_200_OK,
        )

    # =========================================================
    # STOCK ADJUSTMENT
    # =========================================================

    @action(
        detail=False,
        methods=["post"],
        url_path="adjust-stock",
    )
    @transaction.atomic
    def adjust_stock(self, request):

        batch_id = request.data.get("batch")
        quantity = request.data.get("quantity")
        note = request.data.get("note")

        if not batch_id:
            return Response(
                {"detail": "Batch is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        if quantity is None:
            return Response(
                {"detail": "Quantity is required."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            quantity = int(quantity)
        except (TypeError, ValueError):
            return Response(
                {"detail": "Quantity must be a valid number."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        try:
            batch = (
                ProductBatch.objects
                .select_for_update()
                .get(pk=batch_id)
            )
        except ProductBatch.DoesNotExist:
            return Response(
                {"detail": "Batch not found."},
                status=status.HTTP_404_NOT_FOUND,
            )

        new_quantity = batch.quantity + quantity

        if new_quantity < 0:
            return Response(
                {"detail": "Stock cannot be negative."},
                status=status.HTTP_400_BAD_REQUEST,
            )

        batch.quantity = new_quantity

        batch.save(
            update_fields=[
                "quantity",
                "updated_at",
            ]
        )

        StockTransaction.objects.create(
            batch=batch,
            transaction_type="adjustment",
            quantity=quantity,
            note=note,
        )

        return Response(
            ProductBatchSerializer(batch).data,
            status=status.HTTP_200_OK,
        )

    # =========================================================
    # LOW STOCK
    # =========================================================

    @action(
        detail=False,
        methods=["get"],
        url_path="low-stock",
    )
    def low_stock(self, request):

        batches = self.get_queryset().filter(
            quantity__lte=models.F(
                "low_stock_threshold"
            ),
            is_active=True,
        )

        serializer = self.get_serializer(
            batches,
            many=True,
        )

        return Response(serializer.data)

    # =========================================================
    # EXPIRING PRODUCTS
    # =========================================================

    @action(
        detail=False,
        methods=["get"],
        url_path="expiring",
    )
    def expiring(self, request):

        today = timezone.now().date()

        expiry_limit = today + timedelta(days=90)

        batches = (
            self.get_queryset()
            .filter(
                expiry_date__isnull=False,
                expiry_date__gte=today,
                expiry_date__lte=expiry_limit,
                quantity__gt=0,
                is_active=True,
            )
            .order_by("expiry_date")
        )

        serializer = self.get_serializer(
            batches,
            many=True,
        )

        return Response(serializer.data)

    # =========================================================
    # STOCK HISTORY
    # =========================================================
    # =========================================================
    # STOCK HISTORY
    # =========================================================

    @action(
        detail=False,
        methods=["get"],
        url_path="stock-history",
    )
    def stock_history(self, request):

        transactions = (
            StockTransaction.objects
            .select_related(
                "batch",
                "batch__product",
            )
            .order_by("-created_at")
        )

        serializer = StockTransactionSerializer(
            transactions,
            many=True,
        )

        return Response(serializer.data)

        transactions = (
            StockTransaction.objects
            .select_related(
                "batch",
                "batch__product",
            )
            .order_by("-created_at")
        )

        serializer = StockTransactionSerializer(
            transactions,
            many=True,
        )

        return Response(serializer.data)