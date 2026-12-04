from django.contrib.auth import get_user_model

User = get_user_model()


def create_user(username, password, email=None, role='CUSTOMER'):
    user = User.objects.create_user(username=username, password=password, email=email, role=role)
    return user
