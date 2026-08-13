from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from apps.accounts.permissions import IsAdminOrSuper, IsOwnerOrAdmin
from .models import Order
from .serializers import OrderSerializer


class OrderViewSet(viewsets.ModelViewSet):
    queryset = Order.objects.all().order_by('-created_at')
    serializer_class = OrderSerializer
    permission_classes = [IsAuthenticated]

    def get_permissions(self):
        # creating orders allowed for authenticated users
        if self.action == 'create':
            return [IsAuthenticated()]
        # listing all orders only allowed for admins
        if self.action == 'list':
            return [IsAdminOrSuper()]
        # mark_delivered is admin-only
        if self.action == 'mark_delivered':
            return [IsAdminOrSuper()]
        # retrieving a single order: owner or admin
        if self.action == 'retrieve':
            return [IsOwnerOrAdmin()]
        # default
        return [IsAuthenticated()]

    @action(detail=True, methods=['post'])
    def mark_delivered(self, request, pk=None):
        order = self.get_object()
        order.status = 'delivered'
        order.save()
        return Response({'status': 'delivered'})
