from rest_framework.routers import DefaultRouter
from . import views


router = DefaultRouter()

router.register('courses', views.CourseViewSet, basename='courses')
router.register("enrollment", views.EnrollmentViewSet, basename='enrollment')

urlpatterns = router.urls