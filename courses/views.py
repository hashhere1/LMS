from django.shortcuts import render
from rest_framework.viewsets import ModelViewSet
from rest_framework import permissions
from .models import Course, Enrollment
from .serializer import CourseSerializer, EnrollmentSerializer
from .permissions import IsCourseTeacherOrAdmin, IsTeacherOrAdmin, IsAdminOnly, IsStudentReadOnly



class CourseViewSet(ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

    def get_permissions(self):
        if self.action == "create":
            permission_classes = [IsTeacherOrAdmin]
        elif self.action in ["update", "destroy", "partial_update"]:
            permission_classes = [IsCourseTeacherOrAdmin]
        else:
            permission_classes = [permissions.AllowAny]

        return [permission() for permission in permission_classes]


class EnrollmentViewSet(ModelViewSet):
    queryset = Enrollment.objects.all()
    serializer_class = EnrollmentSerializer
    permission_classes = [IsTeacherOrAdmin]
