from django.contrib.auth.models import AbstractUser
from django.db import models 

class User(AbstractUser):

    ROLE_CHOICES = (
        ('SUPER_ADMIN', 'Super Admin'),
        ('ADMIN', 'Admin'),
        ('STAFF', 'Staff'),
        ('CUSTOMER', 'Customer'),
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default='CUSTOMER',
    )

    supabase_id = models.UUIDField(unique=True, null=True, blank=True, editable=False)

    @property
    def effective_role(self):
        if self.is_superuser:
            return 'SUPER_ADMIN'
        # Older public registrations were saved as STAFF without Django staff status.
        if self.role == 'STAFF' and not self.is_staff:
            return 'CUSTOMER'
        return self.role

    def is_admin(self):
        return (
            self.is_superuser
            or self.role in {
                'ADMIN',
                'SUPER_ADMIN',
            }
        )

    def is_super_admin(self):
        return (
            self.is_superuser
            or self.role == 'SUPER_ADMIN'
        )

    def __str__(self):
        return self.username