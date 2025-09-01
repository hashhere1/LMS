from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet

from core.serializer import UserCreateSerializer, UserSerializer
from courses.permissions import IsAdminOnly, IsTeacherOrAdmin
from .models import User


# Create your views here.

class AdminViewSet(ModelViewSet):
    queryset = User.objects.all()
    permission_classes = [IsAdminOnly]


    def get_serializer_class(self):
        if self.action == 'create':
            return UserCreateSerializer
        return UserSerializer

class TeacherViewSet(ModelViewSet):

    serializer_class = UserSerializer
    queryset = User.objects.filter(role=User.ROLE_STUDENT)
    permission_classes = [IsTeacherOrAdmin]

    def perform_create(self, serializer):
        serializer.save(role=User.ROLE_STUDENT)

    def get_serializer_class(self):
        if self.action == 'create':
            return UserCreateSerializer
        return UserSerializer






