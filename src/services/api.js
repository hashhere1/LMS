import axios from "axios";

const API_BASE = "http://localhost:8000/api";

const axiosInstance = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Add JWT automatically
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) config.headers.Authorization = `JWT ${token}`;
  return config;
});

export const authAPI = {
  login: (data) => axiosInstance.post(`/auth/jwt/create/`, data),
  signup: (data) => axiosInstance.post(`/auth/users/`, data),
  logout: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    return Promise.resolve();
  },
  me: () => axiosInstance.get(`/auth/users/me/`),
  refresh: (refreshToken) =>
    axiosInstance.post(`/auth/jwt/refresh/`, { refresh: refreshToken }),
};

export const coursesAPI = {
  browse: () => axiosInstance.get(`/courses/browse/`),
  createCourse: (data) => axiosInstance.post(`/courses/`, data),
  enroll: (courseId) => axiosInstance.post(`/enrollments/enroll/`, { course_id: courseId }),
  drop: (enrollmentId) => axiosInstance.post(`/enrollments/${enrollmentId}/drop/`),
  getEnrollments: () => axiosInstance.get(`/enrollments/`),

  // Teacher/Admin
  removeStudent: (enrollmentId) => axiosInstance.post(`/enrollments/${enrollmentId}/drop/`),
  joinCourse: (courseId) => axiosInstance.post(`/courses/${courseId}/join/`),
  addTeachers: (courseId, teacherIds) =>
    axiosInstance.post(`/courses/${courseId}/teachers/`, { teacher_ids: teacherIds }),
  removeTeacher: (courseId, teacherId) =>
    axiosInstance.delete(`/courses/${courseId}/teachers/`, { data: { teacher_id: teacherId } }),

  // Role-based endpoints
  myEnrollments: () => axiosInstance.get(`/enrollments/`),
  myTeachingCourses: () => axiosInstance.get(`/courses/?role=teacher`),
  allCourses: () => axiosInstance.get(`/courses/?role=admin`),
};
