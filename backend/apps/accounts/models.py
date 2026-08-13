from django.contrib.auth.models import AbstractUser
from django.db import models 

class User(AbstractUser):

    ROLE_CHOICES = (
        ('SUPER_ADMIN', 'Super Admin'),
        ('ADMIN', 'Admin'),
        ('STAFF', 'Staff'),
    )

    role = models.CharField(
        max_length=20,
        choices=ROLE_CHOICES,
        default='STAFF',
    )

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