from rest_framework.permissions import BasePermission


class IsSuperAdmin(BasePermission):
    """
    Allows access only to SUPER_ADMIN users.
    """

    def has_permission(self, request, view):

        user = request.user

        if not user or not user.is_authenticated:
            return False

        return (
            user.is_superuser
            or user.role == 'SUPER_ADMIN'
        )


class IsAdminOrSuper(BasePermission):
    """
    Allows access to ADMIN and SUPER_ADMIN users.
    """

    def has_permission(self, request, view):

        user = request.user

        if not user or not user.is_authenticated:
            return False

        return (
            user.is_superuser
            or user.role in {
                'ADMIN',
                'SUPER_ADMIN',
            }
        )


class IsStaffOrAdmin(BasePermission):
    def has_permission(self, request, view):
        user = request.user
        return bool(
            user and user.is_authenticated
            and (user.is_admin() or user.effective_role == 'STAFF')
        )


class IsOwnerOrAdmin(BasePermission):
    """
    Allows access to object owners,
    ADMIN users and SUPER_ADMIN users.
    """

    def has_permission(self, request, view):

        user = request.user

        return (
            bool(user)
            and user.is_authenticated
        )


    def has_object_permission(
        self,
        request,
        view,
        obj,
    ):

        user = request.user

        if not user or not user.is_authenticated:
            return False


        # ADMIN / SUPER_ADMIN access

        if (
            user.is_superuser
            or user.role in {
                'ADMIN',
                'SUPER_ADMIN',
            }
        ):
            return True


        # Owner access

        owner = (
            getattr(obj, 'user', None)
            or getattr(obj, 'owner', None)
            or getattr(obj, 'created_by', None)
        )

        return owner == user