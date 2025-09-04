from django.db import models
from django.db.models.functions import TruncYear

from core. models import User


# Create your models here.

class Course(models.Model):
    title = models.CharField(max_length=100)
    course_code = models.CharField(max_length=50, unique=True)
    start_date = models.DateTimeField()
    end_date = models.DateTimeField()
    teachers = models.ManyToManyField(User, limit_choices_to={"role": User.ROLE_TEACHER}, blank=True, related_name='courses_teaching')

    def __str__(self):
        return f"Course Code: {self.course_code}: Course Title {self.title}"


class Enrollment(models.Model):
    ACTIVE_STATUS = 'A'
    COMPLETED_STATUS = 'C'
    DROPPED_STATUS = 'D'
    STATUS_CHOICES = [
        (ACTIVE_STATUS, 'Active'),
        (COMPLETED_STATUS, "Completed"),
        (DROPPED_STATUS, "Dropped"),
    ]
    student = models.ForeignKey(User, on_delete=models.CASCADE, limit_choices_to={"role": User.ROLE_STUDENT},  related_name='enrollments')
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='enrollments')
    enrolled_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=1, choices=STATUS_CHOICES, default=ACTIVE_STATUS)

    class Meta:
        unique_together = ['student', 'course']

    def __str__(self):
        return f"Username: {self.student.username}: Course code: {self.course.course_code}"

class CourseSection(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='sections')
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    order = models.PositiveIntegerField(default=0)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.course.title}: {self.title}"

class Content(models.Model):
    CONTENT_TYPE_LECTURES = 'Lectures'
    CONTENT_TYPE_DOCUMENTS = 'Documents'
    CONTENT_TYPE_PPT = 'Ppt'
    CONTENT_TYPE_PDF = 'Pdf'
    CONTENT_TYPE_VIDEOS = 'Video'
    CONTENT_TYPE_EXTERNAL = 'External'

    CONTENT_TYPE_CHOICES = [
        (CONTENT_TYPE_LECTURES, 'Lectures'),
        (CONTENT_TYPE_DOCUMENTS, "Documents"),
        (CONTENT_TYPE_PDF, "Pdf"),
        (CONTENT_TYPE_PPT, "Ppt"),
        (CONTENT_TYPE_VIDEOS, "Video"),
        (CONTENT_TYPE_EXTERNAL, "External"),
    ]

    section = models.ForeignKey(CourseSection, on_delete=models.CASCADE, related_name='contents')
    title = models.CharField(max_length=255)
    content_type = models.CharField(max_length=20, choices=CONTENT_TYPE_CHOICES)
    order = models.PositiveIntegerField(default=0)
    created_at = models.DateField(auto_now_add=True)
    file = models.FileField(upload_to='course_content/', blank=True, null=True)
    external_url = models.URLField(blank=True)
    thumbnail_url = models.URLField(blank=True)

    class Meta:
        ordering = ['order']

    def __str__(self):
        return f"{self.title} ({self.get_content_type_display()})"

    def save(self, *args, **kwargs):
        if self.content_type == self.CONTENT_TYPE_EXTERNAL and self.external_url:
            self._generate_thumbnail()
        super().save(*args, **kwargs)

    def _generate_thumbnail(self):
        import re

        if 'youtube.com' in self.external_url or 'youtu.be' in self.external_url:
            youtube_regex = r'(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})'
            match = re.search(youtube_regex, self.external_url)
            if match:
                video_id = match.group(1)
                self.thumbnail_url = f"https://img.youtube.com/vi/{video_id}/hqdefault.jpg"




