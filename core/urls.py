from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register('admin/users', views.AdminViewSet, basename='admin-users')
router.register('teacher/users', views.TeacherViewSet, basename='teacher-users')
router.register('student/users', views.StudentViewSet, basename='student-users')

urlpatterns = router.urls