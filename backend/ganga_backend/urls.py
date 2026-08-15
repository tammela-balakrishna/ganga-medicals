from django.urls import path, include
from django.contrib import admin
from django.conf import settings
from django.conf.urls.static import static
from rest_framework import routers

from apps.products.urls import router as products_router
from apps.orders.urls import router as orders_router
from apps.accounts.urls import router as accounts_router

router = routers.DefaultRouter()
router.registry.extend(products_router.registry)
router.registry.extend(orders_router.registry)
router.registry.extend(accounts_router.registry)

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include((router.urls, 'api'))),
    path('api/auth/', include('apps.accounts.urls')),
    path('api/payments/', include('apps.payments.urls')),
    path('api/reports/', include('apps.reports.urls')),
    path('api/inventory/', include('apps.inventory.urls')),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
