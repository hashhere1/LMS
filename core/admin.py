from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User, TeacherProfile, StudentProfile

# Register your models here.

@admin.register(User)
class CustomUserAdmin(UserAdmin):
    list_display = ('username', 'email', 'first_name', 'last_name', 'role', 'is_staff')

    fieldsets = UserAdmin.fieldsets + (
        ('Role', {'fields': ('role',)}),
    )
    add_fieldsets = UserAdmin.add_fieldsets + (
        ('Role', {'fields': ('role',)}),
    )

@admin.register(TeacherProfile)
class CustomTeacherAdmin(admin.ModelAdmin):
    list_display = ('user', 'joined_date', 'expertise')
    list_filter = ('expertise', 'joined_date')

@admin.register(StudentProfile)
class CustomStudentAdmin(admin.ModelAdmin):
    list_display = ('user', 'grade')
    list_filter = ('grade',)