from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from apps.accounts.permissions import IsAdminOrSuper
from django_filters.rest_framework import DjangoFilterBackend
from .models import Product
from .serializers import ProductSerializer


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by('-created_at')
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'brand', 'requires_prescription']
    search_fields = ['name', 'brand', 'batch_number']
    ordering_fields = ['price', 'stock', 'expiry_date']

    @action(detail=False, methods=['get'])
    def low_stock(self, request):
        threshold = int(request.query_params.get('threshold', 10))
        qs = self.get_queryset().filter(stock__lte=threshold)
        return Response(ProductSerializer(qs, many=True).data)

    @action(detail=False, methods=['get'])
    def expiring_soon(self, request):
        from django.utils import timezone
        from datetime import timedelta
        days = int(request.query_params.get('days', 30))
        cutoff = timezone.now().date() + timedelta(days=days)
        qs = self.get_queryset().filter(expiry_date__lte=cutoff)
        return Response(ProductSerializer(qs, many=True).data)

    def get_permissions(self):
        # Allow only admins to create/update/delete products
        if self.action in ['create', 'update', 'partial_update', 'destroy']:
            return [IsAdminOrSuper()]
        if self.action in ['low_stock', 'expiring_soon']:
            return [IsAdminOrSuper()]
        return [AllowAny()]
