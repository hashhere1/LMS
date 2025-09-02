from rest_framework import serializers
from .models import Course, Enrollment
from core.models import User


class TeacherSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ["id", "first_name", "last_name", "email"]


class CourseSerializer(serializers.ModelSerializer):
    teacher_info = TeacherSerializer(source='teachers', many=True, read_only=True)

    class Meta:
        model = Course
        fields = ["id", "title", "course_code", "start_date", "end_date", "teacher_info"]
        read_only_fields = ["id", "teacher_info"]


class EnrollmentSerializer(serializers.ModelSerializer):
    student_name = serializers.CharField(source='student.get_full_name', read_only=True)
    course_title = serializers.CharField(source='course.title', read_only=True)

    class Meta:
        model = Enrollment
        fields = ['id', 'student', 'student_name', 'course', 'course_title', 'enrolled_at', 'status']
        read_only_fields = ['id', 'enrolled_at', 'student_name', 'course_title']

    def validate(self, attrs):
        student = attrs.get('student')

        if student and student.role != User.ROLE_STUDENT:
            raise serializers.ValidationError("Only student can enroll")
        return attrs


class PublicCourseSerializer(serializers.ModelSerializer):
    teacher_count = serializers.SerializerMethodField()
    enrolled_students_count = serializers.SerializerMethodField()
    is_enrolled = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = [
            'id', 'title', 'course_code', 'start_date', 'end_date',
            'teacher_count', 'enrolled_students_count', 'is_enrolled'
        ]

    def get_teacher_count(self, obj):
        return obj.teachers.count()

    def get_enrolled_students_count(self, obj):
        return obj.enrollments.filter(status=Enrollment.ACTIVE_STATUS).count()

    def get_is_enrolled(self, obj):
        request = self.context.get('request')
        if request and request.user.is_authenticated and request.user.role == User.ROLE_STUDENT:
            return obj.enrollments.filter(
                student=request.user,
                status=Enrollment.ACTIVE_STATUS
            ).exists()
        return False

