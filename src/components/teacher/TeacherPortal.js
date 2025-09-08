import React from 'react';
import { Link } from 'react-router-dom';

const TeacherPortal = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Teacher Portal</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">👨‍🏫 Course Management</h2>
          <div className="space-y-3">
            <Link to="/create-course" className="block p-3 bg-blue-50 rounded hover:bg-blue-100">
              Create New Course
            </Link>
            <Link to="/my-courses" className="block p-3 bg-green-50 rounded hover:bg-green-100">
              My Teaching Courses
            </Link>
            <Link to="/course-content" className="block p-3 bg-purple-50 rounded hover:bg-purple-100">
              Manage Course Content
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">📊 Student Management</h2>
          <div className="space-y-3">
            <Link to="/student-progress" className="block p-3 bg-yellow-50 rounded hover:bg-yellow-100">
              Student Progress Tracking
            </Link>
            <Link to="/grades" className="block p-3 bg-red-50 rounded hover:bg-red-100">
              Grade Management
            </Link>
            <Link to="/announcements" className="block p-3 bg-gray-50 rounded hover:bg-gray-100">
              Create Announcements
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeacherPortal;