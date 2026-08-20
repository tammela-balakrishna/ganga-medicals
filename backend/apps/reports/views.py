from datetime import date, timedelta

from django.db.models import (
    Sum,
    F,
    DecimalField,
    ExpressionWrapper,
    Q,
)

from rest_framework.decorators import (
    api_view,
    permission_classes,
)

from rest_framework.response import Response

from apps.accounts.permissions import IsAdminOrSuper
from apps.products.models import Product
from apps.inventory.models import ProductBatch
from apps.orders.models import Order


@api_view(["GET"])
@permission_classes([IsAdminOrSuper])
def dashboard(request):

    # =========================================
    # PRODUCTS
    # =========================================

    products_count = Product.objects.count()

    # =========================================
    # ORDERS
    # =========================================

    orders_count = Order.objects.count()

    # =========================================
    # TOTAL SALES
    # =========================================

    total_sales = (
        Order.objects.aggregate(
            total=Sum("total_amount")
        ).get("total")
        or 0
    )

    # =========================================
    # LOW STOCK
    # =========================================
    #
    # Stock now belongs to ProductBatch.
    # A batch is low stock when its quantity
    # is less than or equal to its threshold.
    #

    low_stock_count = ProductBatch.objects.filter(
        is_active=True,
        quantity__lte=F("low_stock_threshold"),
    ).count()

    # =========================================
    # EXPIRING WITHIN 30 DAYS
    # =========================================

    today = date.today()

    expiry_limit = today + timedelta(days=30)

    expiring_soon_count = ProductBatch.objects.filter(
        is_active=True,
        expiry_date__isnull=False,
        expiry_date__gte=today,
        expiry_date__lte=expiry_limit,
    ).count()

    # =========================================
    # TOTAL STOCK
    # =========================================

    total_stock = (
        ProductBatch.objects.filter(
            is_active=True,
        ).aggregate(
            total=Sum("quantity")
        ).get("total")
        or 0
    )

    # =========================================
    # RESPONSE
    # =========================================

    data = {
        "products_count": products_count,
        "orders_count": orders_count,
        "total_sales": float(total_sales),
        "low_stock_count": low_stock_count,
        "expiring_soon_count": expiring_soon_count,
        "total_stock": total_stock,
    }

    return Response(data)