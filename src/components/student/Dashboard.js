import React, { useState, useEffect } from 'react';
import { authAPI } from '../../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
  const token = localStorage.getItem('access_token');
  if (token) {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      console.log('JWT Payload:', payload);
      console.log('Role from JWT:', payload.role);
    } catch (error) {
      console.error('Error parsing JWT:', error);
    }
  }
  loadUserProfile();
}, []);

  const loadUserProfile = async () => {
  try {
    const response = await authAPI.me();
    console.log('📡 API Response from /auth/users/me/:', response.data);
    setUser(response.data);

    // Store the role in a more accessible way if needed
    localStorage.setItem('user_role', response.data.role);
  } catch (error) {
    console.error('Failed to load user profile:', error);
    if (error.response?.status === 401) {
      authAPI.logout();
      window.location.href = '/login';
    }
  } finally {
    setLoading(false);
  }
};


  const handleLogout = () => {
    authAPI.logout();
    window.location.href = '/login';
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (!user) return <div className="p-4">Failed to load user data</div>;

  // Get role display text
  const getRoleText = (role) => {
    switch (role) {
      case 'S': return 'Student';
      case 'T': return 'Teacher';
      case 'A': return 'Administrator';
      default: return role;
    }

  };

  return (
    <div className="p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Welcome, {user.first_name || user.username}!</h1>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <p className="text-gray-600">Role: {getRoleText(user.role)}</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
        {/* Common links for all roles */}
        <Link to="/courses" className="p-4 border rounded bg-purple-100 hover:bg-purple-200 transition">
          📚 Browse Courses
        </Link>

        <Link to="/my-enrollments" className="p-4 border rounded bg-purple-100 hover:bg-purple-200 transition">
          🎓 My Enrollments
        </Link>

        {/* Student-specific links */}
        {user.role === 'S' && (
          <Link to="/student-portal" className="p-4 border rounded bg-green-100 hover:bg-green-200 transition">
            🎓 Student Portal
          </Link>
        )}

        {/* Teacher-specific links (also available to admins) */}
        {(user.role === 'T' || user.role === 'A') && (
          <>
            <Link to="/teacher-portal" className="p-4 border rounded bg-blue-100 hover:bg-blue-200 transition">
              👨‍🏫 Teacher Portal
            </Link>
            <Link to="/create-course" className="p-4 border rounded bg-indigo-100 hover:bg-indigo-200 transition">
              ➕ Create Course
            </Link>
          </>
        )}

        {/* Admin-specific links */}
        {user.role === 'A' && (
          <>
            <Link to="/admin-portal" className="p-4 border rounded bg-red-100 hover:bg-red-200 transition">
              ⚙️ Admin Portal
            </Link>
            <Link to="/user-management" className="p-4 border rounded bg-orange-100 hover:bg-orange-200 transition">
              👥 User Management
            </Link>
          </>
        )}
      </div>

      {/* Role-specific welcome message */}
      {user.role === 'T' && (
        <div className="mt-6 p-4 bg-blue-50 rounded">
          <h2 className="text-lg font-semibold">Teacher Resources</h2>
          <p>Access your teaching dashboard, create courses, and manage your classes.</p>
        </div>
      )}

      {user.role === 'A' && (
        <div className="mt-6 p-4 bg-red-50 rounded">
          <h2 className="text-lg font-semibold">Administrator Tools</h2>
          <p>Manage users, courses, and system settings from the admin portal.</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;