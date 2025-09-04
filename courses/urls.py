from django.urls import path, include
from rest_framework.routers import DefaultRouter
from rest_framework_nested.routers import NestedSimpleRouter
from . import views


router = DefaultRouter()

router.register('courses', views.CourseViewSet, basename='courses')
router.register("enrollment", views.EnrollmentViewSet, basename='enrollment')

courses_router = NestedSimpleRouter(router, 'courses', lookup='course')
courses_router.register('sections', views.CourseSectionViewSet, basename='course-sections')

section_router = NestedSimpleRouter(courses_router, 'sections', lookup='section')
section_router.register('content', views.ContentViewSet, basename='section-content')

urlpatterns = [
    path('', include(router.urls)),
    path('', include(courses_router.urls)),
    path('', include(section_router.urls)),
]