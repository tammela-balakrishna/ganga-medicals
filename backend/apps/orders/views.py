from rest_framework import viewsets
from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import action
from rest_framework.response import Response
from apps.accounts.permissions import (
    IsAdminOrSuper,
    IsOwnerOrAdmin,
)

from .models import Order
from .serializers import OrderSerializer


class OrderViewSet(viewsets.ModelViewSet):

    queryset = Order.objects.all().order_by("-created_at")

    serializer_class = OrderSerializer

    permission_classes = [
        IsAuthenticated
    ]

    def get_permissions(self):

        if self.action == "create":
            return [
                IsAuthenticated()
            ]

        if self.action == "list":
            return [
                IsAdminOrSuper()
            ]

        if self.action == "retrieve":
            return [
                IsOwnerOrAdmin()
            ]

        if self.action in [
            "mark_delivered",
            "cancel",
            "update",
            "partial_update",
            "destroy",
        ]:
            return [
                IsAdminOrSuper()
            ]

        return [
            IsAuthenticated()
        ]

    @action(
        detail=True,
        methods=["post"],
    )
    def mark_delivered(
        self,
        request,
        pk=None,
    ):

        order = self.get_object()

        order.status = "delivered"

        order.save(
            update_fields=[
                "status",
                "updated_at",
            ]
        )

        return Response(
            {
                "status": "delivered"
            }
        )