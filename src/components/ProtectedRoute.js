// ProtectedRoute.js
import React, { useState, useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { authAPI } from '../services/api';

const ProtectedRoute = ({ roles, children }) => {
  const [userRole, setUserRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuthentication();
  }, []);

  const checkAuthentication = async () => {
    const token = localStorage.getItem('access_token');
    
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      // Get user data from API to get the actual role
      const response = await authAPI.me();
      console.log('👤 User role from API:', response.data.role);
      setUserRole(response.data.role);
    } catch (error) {
      console.error('Failed to get user role:', error);
      if (error.response?.status === 401) {
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="p-4">Loading...</div>;
  }

  const token = localStorage.getItem('access_token');
  if (!token) {
    return <Navigate to="/login" />;
  }

  // If roles are specified but user role is not available yet or not allowed
  if (roles && userRole && !roles.includes(userRole)) {
    console.log('🚫 Role not allowed. User role:', userRole, 'Required roles:', roles);
    return <Navigate to="/dashboard" />;
  }

  // If user role is still loading but we have a token, allow access temporarily
  // The actual role check will happen in the component itself
  return children;
};

export default ProtectedRoute;