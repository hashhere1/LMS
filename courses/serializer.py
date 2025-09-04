from rest_framework import serializers
from .models import Course, Enrollment, CourseSection, Content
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

class EnrollmentCreateSerializer(serializers.Serializer):

    course_id = serializers.IntegerField()
    def validate_course_id(self, value):
        try:
            Course.objects.get(id=value)
        except Course.DoesNotExist:
            raise serializers.ValidationError("Course does not exist")
        return value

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

class CourseSectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = CourseSection
        fields = ["id", "title", "course", "description", "order"]
        read_only_fields = ['course']

class ContentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Content
        fields = ['id', "section", "title", "content_type", "order", "file", "external_url", "thumbnail_url", "created_at"]
        read_only_fields = ['thumbnail_url']

    def validate(self, attrs):
        content_type = attrs.get('content_type')
        file = attrs.get('file')
        external_url = attrs.get('external_url')

        if content_type == Content.CONTENT_TYPE_EXTERNAL:
            if not external_url:
                raise serializers.ValidationError("External URL is required for external content")
            if file:
                raise serializers.ValidationError("File should not be provided for external content")

        elif content_type in [Content.CONTENT_TYPE_LECTURES, Content.CONTENT_TYPE_PDF, Content.CONTENT_TYPE_PPT, Content.CONTENT_TYPE_DOCUMENTS, Content.CONTENT_TYPE_VIDEOS]:
            if not file:
                raise serializers.ValidationError("File Upload is required for this content type")

        return attrs

    class ContentResponseSerializer(serializers.ModelSerializer):
        # Include thumbnail_url only in responses, not requests
        class Meta:
            model = Content
            fields = [
                'id', 'section', 'title', 'content_type', 'order',
                'file', 'external_url', 'thumbnail_url', 'created_at'  # INCLUDED for responses
            ]
            read_only_fields = ['section', 'thumbnail_url', 'created_at']

class ContentDetailSerializer(ContentSerializer):
    section_title = serializers.CharField(source='section.title', read_only=True)
    course_title = serializers.CharField(source='course.title', read_only=True)

    class Meta:
        fields = ContentSerializer.Meta.fields + ['section_title', "course_title"]

