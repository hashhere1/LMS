import axios from "axios";

const API_BASE = "http://localhost:8000";

// Axios instance
const axiosInstance = axios.create({
  baseURL: API_BASE,
  headers: {
    "Content-Type": "application/json",
  },
});

// Attach JWT token automatically
axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token");
  if (token) {
    config.headers.Authorization = `JWT ${token}`; // ✅ Django SIMPLE_JWT expects JWT
  }
  return config;
});

// ================== AUTH API ==================
export const authAPI = {
  // Login and save tokens
  login: async (data) => {
    const response = await axiosInstance.post(`/auth/jwt/create/`, data);

    const { access, refresh } = response.data;
    if (access) localStorage.setItem("access_token", access);
    if (refresh) localStorage.setItem("refresh_token", refresh);

    return response;
  },

  // Register a new user
  signup: (data) => axiosInstance.post(`/core/student/users/`, data),

  // Logout: remove tokens
  logout: () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    return Promise.resolve();
  },

  // Get current user profile
  me: () => axiosInstance.get(`/auth/users/me/`),

  // Refresh access token using refresh token
  refresh: async () => {
    try {
      const refreshToken = localStorage.getItem("refresh_token");
      if (!refreshToken) return Promise.reject("No refresh token found");

      const response = await axiosInstance.post(`/auth/jwt/refresh/`, {
        refresh: refreshToken,
      });

      const { access } = response.data;
      if (access) localStorage.setItem("access_token", access);

      return response;
    } catch (err) {
      return Promise.reject(err);
    }
  },
};

// ================== COURSES API ==================
export const coursesAPI = {
  // Public course browsing
  browse: () => axiosInstance.get(`/courses/courses/browse/`),

  // Course management
  createCourse: (data) => axiosInstance.post(`/courses/courses/`, data),
  listCourses: () => axiosInstance.get(`/courses/courses/`),

  // Enrollment endpoints - FIXED
  enroll: (courseId) =>
    axiosInstance.post(`/courses/enrollment/enroll/`, { course_id: courseId }),

  getEnrollments: () => axiosInstance.get(`/courses/enrollment/`),

  drop: (enrollmentId) =>
    axiosInstance.post(`/courses/enrollment/${enrollmentId}/drop/`),

  // Teacher endpoints
  joinCourse: (courseId) => axiosInstance.post(`/courses/courses/${courseId}/join/`),

  // Teacher management
  addTeachers: (courseId, teacherIds) =>
    axiosInstance.post(`/courses/courses/${courseId}/teachers/`, {
      teacher_ids: teacherIds
    }),

  removeTeacher: (courseId, teacherId) =>
    axiosInstance.delete(`/courses/courses/${courseId}/teachers/`, {
      data: { teacher_id: teacherId }
    }),

  // Role-based endpoints
  myTeachingCourses: () => axiosInstance.get(`/courses/courses/`),
  allCourses: () => axiosInstance.get(`/courses/courses/`),
};
