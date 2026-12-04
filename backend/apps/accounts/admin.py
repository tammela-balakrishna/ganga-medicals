from django.contrib import admin
from django.contrib.auth import get_user_model
from django.contrib.auth.admin import UserAdmin as DjangoUserAdmin


User = get_user_model()


@admin.register(User)
class UserAdmin(DjangoUserAdmin):

    fieldsets = DjangoUserAdmin.fieldsets + (("Application role", {"fields": ("role",)}),)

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

        return obj.effective_role
