from djoser.serializers import UserSerializer as BaseUserSerializer, UserCreateSerializer as BaseUserCreateSerializer, UserDeleteSerializer
from .models import User, StudentProfile
from rest_framework import serializers

class UserCreateSerializer(BaseUserCreateSerializer):
    class Meta(BaseUserCreateSerializer.Meta):
        fields = ["id", "username", "email", "password", "first_name", "last_name", "role"]

    def validate(self, attrs):
        request = self.context.get('request')
        requested_role = attrs.get('role')

        if not request or not request.user.is_authenticated:
            if requested_role and requested_role != User.ROLE_STUDENT:
                raise serializers.ValidationError({
                    'role': 'You can only create student accounts.'
                })
            attrs['role'] = User.ROLE_STUDENT
            return attrs

        current_user_role = request.user.role

        if current_user_role != User.ROLE_ADMIN:
            if requested_role in [User.ROLE_TEACHER, User.ROLE_ADMIN]:
                raise serializers.ValidationError({
                    'role': 'Only administrators can create teacher or admin accounts.'
                })

        return attrs

    def create(self, validated_data):
        user = super().create(validated_data)

        if user.role == User.ROLE_STUDENT:
            StudentProfile.objects.create(user=user)

        return user


class UserSerializer(BaseUserSerializer):
    class Meta(BaseUserSerializer.Meta):
        fields = ["id", "username", "email", "first_name", "last_name", "role"]

    def create(self, validated_data):
        password = validated_data.pop("password")
        user = User.objects.create(**validated_data)
        user.set_password(password)
        user.save()
        return user

class StudentRegistrationSerializer(BaseUserCreateSerializer):
    grade = serializers.CharField(write_only=True)
    class Meta(BaseUserCreateSerializer.Meta):
        model = User
        fields = ["id", "username", "email", "first_name", "last_name", "password", "grade"]

    def validate(self, attrs):
        attrs['role'] = User.ROLE_STUDENT
        return attrs

    def create(self, validated_data):
        grade = validated_data.pop("grade", None)
        user = super().create(validated_data)
        if grade is not None:
            StudentProfile.objects.create(user=user, grade=grade)
        return user

