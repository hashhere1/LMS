import React from 'react';
import { Link } from 'react-router-dom';

const StudentPortal = () => {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Student Portal</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">📚 My Learning</h2>
          <div className="space-y-3">
            <Link to="/my-enrollments" className="block p-3 bg-blue-50 rounded hover:bg-blue-100">
              My Enrolled Courses
            </Link>
            <Link to="/courses" className="block p-3 bg-green-50 rounded hover:bg-green-100">
              Browse Available Courses
            </Link>
            <Link to="/my-progress" className="block p-3 bg-purple-50 rounded hover:bg-purple-100">
              My Progress & Grades
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">📋 Resources</h2>
          <div className="space-y-3">
            <Link to="/assignments" className="block p-3 bg-yellow-50 rounded hover:bg-yellow-100">
              Assignments & Deadlines
            </Link>
            <Link to="/certificates" className="block p-3 bg-red-50 rounded hover:bg-red-100">
              Certificates & Achievements
            </Link>
            <Link to="/support" className="block p-3 bg-gray-50 rounded hover:bg-gray-100">
              Student Support
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentPortal;