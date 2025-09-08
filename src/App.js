import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/auth/Login';
import Dashboard from './components/student/Dashboard';
import CourseBrowser from './components/student/CourseBrowser';
import MyEnrollments from './components/student/MyEnrollments';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import './App.css';

// ---------------- Protected Route Component ----------------
const ProtectedRoute = ({ children, roles }) => {
  const token = localStorage.getItem('access_token');
  if (!token) return <Navigate to="/login" />;

  if (!roles || roles.length === 0) return children;

  try {
    const payload = JSON.parse(atob(token.split('.')[1]));
    if (!roles.includes(payload.role)) return <Navigate to="/dashboard" />;
  } catch (error) {
    return <Navigate to="/login" />;
  }

  return children;
};

// ---------------- Main App ----------------
function App() {
  const isAuthenticated = !!localStorage.getItem('access_token');

  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />}
        />

        {/* Student Routes */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute roles={['S','T','A']}>
              <Dashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/courses"
          element={
            <ProtectedRoute roles={['S','T','A']}>
              <CourseBrowser />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-enrollments"
          element={
            <ProtectedRoute roles={['S','T','A']}>
              <MyEnrollments />
            </ProtectedRoute>
          }
        />

        {/* Teacher Routes */}
        <Route
          path="/teacher-dashboard"
          element={
            <ProtectedRoute roles={['T','A']}>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin Routes */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute roles={['A']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Default Route */}
        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
