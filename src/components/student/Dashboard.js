import React, { useState, useEffect } from 'react';
import { authAPI } from '../../services/api';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [user,setUser]=useState(null);

  useEffect(()=>{
    authAPI.me().then(res=>setUser(res.data)).catch(err=>console.error(err));
  },[]);

  if(!user) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h1>Welcome, {user.first_name||user.username}</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <Link to="/courses" className="p-4 border rounded bg-purple-100">Browse Courses</Link>
        <Link to="/my-enrollments" className="p-4 border rounded bg-purple-100">My Enrollments</Link>
        {user.role==='T' && <Link to="/teacher-dashboard" className="p-4 border rounded bg-purple-200">Teacher Portal</Link>}
        {user.role==='A' && <Link to="/admin-dashboard" className="p-4 border rounded bg-purple-300">Admin Panel</Link>}
      </div>
    </div>
  );
};

export default Dashboard;
