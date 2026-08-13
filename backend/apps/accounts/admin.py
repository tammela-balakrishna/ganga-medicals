from django.contrib import admin
from django.contrib.auth import get_user_model


User = get_user_model()


@admin.register(User)
class UserAdmin(admin.ModelAdmin):

    list_display = (
        'username',
        'email',
        'display_role',
        'is_staff',
        'is_superuser',
        'is_active',
    )

    list_filter = (
        'role',
        'is_staff',
        'is_superuser',
        'is_active',
    )

    search_fields = (
        'username',
        'email',
    )

    ordering = (
        '-date_joined',
    )

    @admin.display(
        description='Role',
        ordering='role',
    )
    def display_role(self, obj):

        if obj.is_superuser:
            return 'SUPER_ADMIN'

        return obj.role