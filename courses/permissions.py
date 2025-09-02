from rest_framework import permissions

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


