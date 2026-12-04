from django.db.models import Min, Q, Sum
from django.utils import timezone
from rest_framework import viewsets, filters
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny
from apps.accounts.permissions import IsAdminOrSuper
from django_filters.rest_framework import DjangoFilterBackend
from .models import Product
from .serializers import ProductDetailSerializer, ProductSerializer


class ProductViewSet(viewsets.ModelViewSet):
    queryset = Product.objects.all().order_by('-created_at')
    serializer_class = ProductSerializer
    permission_classes = [AllowAny]
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['category', 'brand', 'requires_prescription']
    search_fields = ['name', 'brand']
    ordering_fields = ['price', 'stock', 'expiry_date']

    def get_queryset(self):
        available = (
            Q(batches__is_active=True, batches__quantity__gt=0)
            & (Q(batches__expiry_date__isnull=True) | Q(batches__expiry_date__gte=timezone.localdate()))
        )
        return super().get_queryset().annotate(
            price=Min("batches__selling_price", filter=available),
            stock=Sum("batches__quantity", filter=available, default=0),
            expiry_date=Min("batches__expiry_date", filter=available),
        )

    def get_serializer_class(self):
        if self.action == "retrieve":
            return ProductDetailSerializer
        return super().get_serializer_class()

    @action(detail=False, methods=['get'])
    def low_stock(self, request):
        threshold = int(request.query_params.get('threshold', 10))
        qs = self.get_queryset().filter(stock__lte=threshold)
        return Response(ProductSerializer(qs, many=True).data)

    @action(detail=False, methods=['get'])
    def expiring_soon(self, request):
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
