from rest_framework import serializers
from django.contrib.auth import get_user_model

User = get_user_model()


class UserSerializer(serializers.ModelSerializer):

    role = serializers.SerializerMethodField()

    class Meta:
        model = User

        fields = (
            'id',
            'username',
            'email',
            'first_name',
            'last_name',
            'role',
            'date_joined',
        )

    def get_role(self, obj):
        if obj.is_superuser:
            return 'SUPER_ADMIN'

        return obj.role


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(write_only=True)

    class Meta:
        model = User

        fields = (
            'username',
            'email',
            'password',
        )

    def create(self, validated_data):
        user = User.objects.create_user(
            username=validated_data['username'],
            email=validated_data.get('email'),
            password=validated_data['password'],
            role='STAFF',
        )

        return user