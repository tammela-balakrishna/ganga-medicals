from datetime import date, timedelta

from django.db.models import (
    Sum,
    F,
    DecimalField,
    ExpressionWrapper,
)

from rest_framework.decorators import (
    api_view,
    permission_classes,
)

from rest_framework.response import Response

from apps.accounts.permissions import IsAdminOrSuper
from apps.products.models import Product
from apps.orders.models import Order, OrderItem


@api_view(['GET'])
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

    total_sales = 0

    if hasattr(Order, 'total_amount'):

        total = Order.objects.aggregate(
            total=Sum('total_amount')
        )

        total_sales = total.get('total') or 0

    else:

        total = OrderItem.objects.aggregate(
            total=Sum(
                ExpressionWrapper(
                    F('quantity') * F('unit_price'),
                    output_field=DecimalField(
                        max_digits=12,
                        decimal_places=2,
                    ),
                )
            )
        )

        total_sales = total.get('total') or 0


    # =========================================
    # LOW STOCK
    # =========================================

    low_stock_count = Product.objects.filter(
        stock__lte=10
    ).count()


    # =========================================
    # EXPIRING WITHIN 30 DAYS
    # =========================================

    today = date.today()

    expiry_limit = today + timedelta(days=30)

    expiring_soon_count = Product.objects.filter(
        expiry_date__isnull=False,
        expiry_date__gte=today,
        expiry_date__lte=expiry_limit,
    ).count()


    # =========================================
    # RESPONSE
    # =========================================

    data = {
        'products_count': products_count,
        'orders_count': orders_count,
        'total_sales': float(total_sales),
        'low_stock_count': low_stock_count,
        'expiring_soon_count': expiring_soon_count,
    }

    return Response(data)