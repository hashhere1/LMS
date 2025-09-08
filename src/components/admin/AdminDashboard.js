import React from 'react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="p-4">
      <h1>Admin Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <Link to="/admin/users" className="p-4 border rounded bg-yellow-100">User Management</Link>
        <Link to="/admin/courses" className="p-4 border rounded bg-yellow-100">Course Management</Link>
        <Link to="/admin/enrollments" className="p-4 border rounded bg-yellow-100">Enrollments</Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
