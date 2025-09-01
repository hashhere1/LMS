from django.db import models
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

