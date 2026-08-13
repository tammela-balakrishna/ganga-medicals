from django.db import models
from apps.common.models import TimeStampedModel


class Product(TimeStampedModel):
    CATEGORY_CHOICES = (
        ('human', 'Human'),
        ('veterinary', 'Veterinary'),
        ('otc', 'OTC'),
    )
    name = models.CharField(max_length=255)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES)
    brand = models.CharField(max_length=100, blank=True, null=True)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    stock = models.IntegerField(default=0)
    expiry_date = models.DateField(blank=True, null=True)
    batch_number = models.CharField(max_length=100, blank=True, null=True)
    description = models.TextField(blank=True, null=True)
    image = models.URLField(blank=True, null=True)
    requires_prescription = models.BooleanField(default=False)

    def __str__(self):
        return f"{self.name} - {self.brand or ''}"
