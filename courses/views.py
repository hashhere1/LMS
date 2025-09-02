from django.shortcuts import render
from rest_framework.decorators import action
from rest_framework.viewsets import ModelViewSet
from rest_framework import permissions, status
from rest_framework.response import Response

from core.models import User
from .models import Course, Enrollment
from .serializer import CourseSerializer, EnrollmentSerializer, PublicCourseSerializer
from .permissions import IsCourseTeacherOrAdmin, IsTeacherOrAdmin, IsAdminOnly, IsStudentReadOnly, CanBrowseCourse


class CourseViewSet(ModelViewSet):
    queryset = Course.objects.all()
    serializer_class = CourseSerializer

    def get_permissions(self):
        if self.action == "create":
            permission_classes = [IsTeacherOrAdmin]
        elif self.action in ["browse", "list", "retrieve"]:
            permission_classes = [CanBrowseCourse]
        elif self.action in ["update", "destroy", "partial_update", "teachers"]:
            permission_classes = [IsCourseTeacherOrAdmin]
        elif self.action == "join":
            permission_classes = [IsTeacherOrAdmin]
        else:
            permission_classes = [permissions.IsAuthenticated]
        return [permission() for permission in permission_classes]

    @action(detail=True, methods=['post', 'delete'], permission_classes=[IsCourseTeacherOrAdmin])
    def teachers(self, request, pk=None):
        course = self.get_object()

        if request.method == 'POST':
            return self._add_teachers(course, request)
        elif request.method == 'DELETE':
            return self._remove_teacher(course, request)

        return Response({'error': 'Method not allowed'}, status=status.HTTP_405_METHOD_NOT_ALLOWED)

    @action(detail=False, methods=['get'])
    def browse(self, request):
        """
        Public endpoint for browsing available courses
        GET /api/courses/browse/
        """
        courses = Course.objects.all()
        serializer = PublicCourseSerializer(courses, many=True, context={'request': request})
        return Response(serializer.data)

    @action(detail=True, methods=['post'], permission_classes=[IsTeacherOrAdmin])
    def join(self, request, pk=None):
        """
        Allow teachers to add themselves to a course
        """
        course = self.get_object()
        teacher = request.user

        # Verify the user is actually a teacher
        if teacher.role != User.ROLE_TEACHER:
            return Response(
                {'error': 'Only teachers can join courses'},
                status=status.HTTP_403_FORBIDDEN
            )

        # Check if already a teacher in this course
        if course.teachers.filter(id=teacher.id).exists():
            return Response(
                {'error': 'You are already a teacher in this course'},
                status=status.HTTP_400_BAD_REQUEST
            )

        # Add the teacher to the course
        course.teachers.add(teacher)

        return Response({
            'status': 'Successfully joined the course',
            'course': CourseSerializer(course, context={'request': request}).data
        }, status=status.HTTP_200_OK)

    def _add_teachers(self, course, request):
        """Helper method to add teachers"""
        teacher_ids = request.data.get('teacher_ids', [])
        if not teacher_ids:
            return Response({'error': 'teacher_ids array required'}, status=status.HTTP_400_BAD_REQUEST)

        teachers = User.objects.filter(id__in=teacher_ids, role=User.ROLE_TEACHER)
        added_count = teachers.count()
        course.teachers.add(*teachers)

        return Response({
            'status': f'Added {added_count} teachers to course',
            'added_teachers': [{'id': t.id, 'name': t.get_full_name()} for t in teachers]
        })

    def _remove_teacher(self, course, request):
        """Helper method to remove a teacher"""
        teacher_id = request.data.get('teacher_id')
        if not teacher_id:
            return Response({'error': 'teacher_id required'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            teacher = User.objects.get(id=teacher_id, role=User.ROLE_TEACHER)
            if not course.teachers.filter(id=teacher.id).exists():
                return Response({'error': 'Teacher is not assigned to this course'}, status=status.HTTP_400_BAD_REQUEST)

            course.teachers.remove(teacher)
            return Response({
                'status': 'Teacher removed from course',
                'removed_teacher': {'id': teacher.id, 'name': teacher.get_full_name()}
            })
        except User.DoesNotExist:
            return Response({'error': 'Teacher not found'}, status=status.HTTP_404_NOT_FOUND)

    def get_serializer_context(self):
        context = super().get_serializer_context()
        context['request'] = self.request
        return context


class EnrollmentViewSet(ModelViewSet):
    queryset = Enrollment.objects.all()
    serializer_class = EnrollmentSerializer
    permission_classes = [IsTeacherOrAdmin]

    @action(detail=False, methods=['post'], permission_classes=[permissions.IsAuthenticated])
    def enroll(self, request):
        student = request.user

        if student.role != User.ROLE_STUDENT:
            return Response(
                {'error': 'Only students can enroll in courses'},
                status=status.HTTP_403_FORBIDDEN
            )

        course_id = request.data.get('course_id')
        if not course_id:
            return Response(
                {'error': 'course_id is required'},
                status=status.HTTP_400_BAD_REQUEST
            )

        try:
            course = Course.objects.get(id=course_id)

            existing_enrollment = Enrollment.objects.filter(
                student=student,
                course=course,
                status=Enrollment.ACTIVE_STATUS
            ).first()

            if existing_enrollment:
                return Response(
                    {'error': 'You are already enrolled in this course'},
                    status=status.HTTP_400_BAD_REQUEST
                )

            enrollment = Enrollment.objects.create(
                student=student,
                course=course,
                status=Enrollment.ACTIVE_STATUS
            )

            serializer = EnrollmentSerializer(enrollment)
            return Response({
                'message': 'Successfully enrolled in course',
                'enrollment': serializer.data
            }, status=status.HTTP_201_CREATED)

        except Course.DoesNotExist:
            return Response(
                {'error': 'Course not found'},
                status=status.HTTP_404_NOT_FOUND
            )
