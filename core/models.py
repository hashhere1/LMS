from django.contrib.auth.models import AbstractUser
from django.core.exceptions import ValidationError
from django.db import models
from django.db.models import OneToOneField



class User(AbstractUser):
    ROLE_ADMIN = 'A'
    ROLE_TEACHER = 'T'
    ROLE_STUDENT = 'S'
    ROLE_CHOICES = [
        (ROLE_ADMIN, "Admin"),
        (ROLE_TEACHER, "Teacher"),
        (ROLE_STUDENT, "Student"),
    ]
    email = models.EmailField(unique=True)
    role = models.CharField(max_length=1, choices=ROLE_CHOICES, default=ROLE_STUDENT)

class TeacherProfile(models.Model):
    user = OneToOneField(User, on_delete=models.CASCADE)
    joined_date = models.DateField(auto_now_add=True)
    expertise = models.CharField(max_length=50)

    def clean(self):
        if self.user.role != User.ROLE_TEACHER:
            raise ValidationError("Only Teachers can have teacher profile.")

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Teacher: {self.user.username}"



class StudentProfile(models.Model):
    user = OneToOneField(User, on_delete=models.CASCADE)
    grade = models.CharField(max_length=50)

    def clean(self):
        if self.user.role != User.ROLE_STUDENT:
            raise ValidationError("Only Students can have student profile.")

    def save(self, *args, **kwargs):
        self.full_clean()
        super().save(*args, **kwargs)

    def __str__(self):
        return f"Student: {self.user.username}"

