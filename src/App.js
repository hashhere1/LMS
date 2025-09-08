import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/auth/Login';
import Dashboard from './components/student/Dashboard';
import CourseBrowser from './components/student/CourseBrowser';
import MyEnrollments from './components/student/MyEnrollments';
import TeacherDashboard from './components/teacher/TeacherDashboard';
import AdminDashboard from './components/admin/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';
import StudentPortal from './components/student/StudentPortal';
import TeacherPortal from './components/teacher/TeacherPortal';
import AdminPortal from './components/admin/AdminPortal';
import './App.css';

function App() {
  const isAuthenticated = !!localStorage.getItem('access_token');

  return (
    <Router>
      <Routes>
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/dashboard" /> : <Login />}
        />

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
        <Route
          path="/teacher-dashboard"
          element={
            <ProtectedRoute roles={['T','A']}>
              <TeacherDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute roles={['A']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
          <Route
          path="/student-portal"
          element={
            <ProtectedRoute roles={['S']}>
              <StudentPortal />
            </ProtectedRoute>
          }
        />
        <Route
          path="/teacher-portal"
          element={
            <ProtectedRoute roles={['T', 'A']}>
              <TeacherPortal />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin-portal"
          element={
            <ProtectedRoute roles={['A']}>
              <AdminPortal />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
