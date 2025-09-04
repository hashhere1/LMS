from rest_framework import permissions
from .models import Course

class IsAdminOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user and request.user.is_authenticated and request.user.role == request.user.ROLE_ADMIN
        )

class IsTeacherOrAdmin(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(
            request.user and request.user.is_authenticated and request.user.role in [request.user.ROLE_TEACHER, request.user.ROLE_ADMIN]
        )

class IsCourseTeacherOrAdmin(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if not request.user.is_authenticated:
            return False

        if request.user.role == request.user.ROLE_STUDENT:
            return request.method in permissions.SAFE_METHODS

        if request.user.role == request.user.ROLE_ADMIN:
            return True

        return obj.teachers.filter(id=request.user.id).exists()

class IsStudentReadOnly(permissions.BasePermission):
    def has_permission(self, request, view):
        if not request.user.is_authenticated:
            return False
        if request.method in permissions.SAFE_METHODS:
            return request.user.role in [request.user.ROLE_STUDENT, request.user.ROLE_TEACHER, request.user.ROLE_ADMIN]
        return request.user.role in [request.user.ROLE_TEACHER, request.user.ROLE_ADMIN]

class CanBrowseCourse(permissions.BasePermission):
    def has_permission(self, request, view):
        if view.action in ["list", "retrieve", "browse"]:
            return True
        return request.user and request.user.is_authenticated


class CourseSectionPermission(permissions.BasePermission):
    """
    Comprehensive permission for course sections
    - Allows browsable API only for authenticated users with access
    - Returns 401/403 for unauthorized users
    """

    def has_permission(self, request, view):
        # Always allow OPTIONS method for CORS/preflight
        if request.method == 'OPTIONS':
            return True

        if not request.user.is_authenticated:
            # This will trigger 401 Unauthorized
            return False

        # Check if user has access to this specific course
        course_id = view.kwargs.get('course_pk')
        if course_id:
            try:
                course = Course.objects.get(id=course_id)
                return IsCourseTeacherOrAdmin().has_object_permission(request, view, course)
            except Course.DoesNotExist:
                return False
        return True

class IsContentCourseTeacherOrAdmin(permissions.BasePermission):
    def has_object_permission(self, request, view, obj):
        if not request.user.is_authenticated:
            return False
        if request.user.role == request.user.ROLE_STUDENT:
            return request.method in permissions.SAFE_METHODS

        if request.user.role == request.user.ROLE_ADMIN:
            return True
        return obj.section.course.teachers.filter(id=request.user.id).exists()


