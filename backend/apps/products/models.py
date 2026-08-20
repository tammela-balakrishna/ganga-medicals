from django.db import models
from apps.common.models import TimeStampedModel


class Product(TimeStampedModel):
    class Category(models.TextChoices):
        HUMAN = "human", "Human"
        VETERINARY = "veterinary", "Veterinary"
        OTC = "otc", "OTC"

    name = models.CharField(
        max_length=255,
    )

    category = models.CharField(
        max_length=50,
        choices=Category.choices,
    )

    brand = models.CharField(
        max_length=100,
        blank=True,
        null=True,
    )

    description = models.TextField(
        blank=True,
        null=True,
    )

    image = models.URLField(
        blank=True,
        null=True,
    )

    requires_prescription = models.BooleanField(
        default=False,
    )

    def __str__(self):
        return f"{self.name} - {self.brand or ''}"