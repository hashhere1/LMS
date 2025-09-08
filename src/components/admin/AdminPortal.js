import React from 'react';
import { Link } from 'react-router-dom';

const AdminPortal = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Admin Portal</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">👥 User Management</h2>
          <div className="space-y-3">
            <Link to="/admin/users" className="block p-3 bg-blue-50 rounded hover:bg-blue-100">
              Manage All Users
            </Link>
            <Link to="/admin/teachers" className="block p-3 bg-green-50 rounded hover:bg-green-100">
              Teacher Management
            </Link>
            <Link to="/admin/students" className="block p-3 bg-purple-50 rounded hover:bg-purple-100">
              Student Management
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">📊 System Management</h2>
          <div className="space-y-3">
            <Link to="/admin/courses" className="block p-3 bg-yellow-50 rounded hover:bg-yellow-100">
              Course Catalog Management
            </Link>
            <Link to="/admin/enrollments" className="block p-3 bg-red-50 rounded hover:bg-red-100">
              Enrollment Management
            </Link>
            <Link to="/admin/settings" className="block p-3 bg-gray-50 rounded hover:bg-gray-100">
              System Settings
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPortal;