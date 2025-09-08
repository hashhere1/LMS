import React, { useEffect, useState } from 'react';
import { coursesAPI } from '../../services/api';
import { Link } from 'react-router-dom';
import MyCourses from '../shared/MyCourses';

const TeacherDashboard = () => {
  const [courses,setCourses]=useState([]);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{ load(); }, []);

  const load = async () => {
    try{ const res = await coursesAPI.myTeachingCourses(); setCourses(res.data); }
    catch(err){ console.error(err); }
    finally{ setLoading(false); }
  };

  if(loading) return <div>Loading...</div>;

  return (
    <div className="p-4">
      <h1>Teacher Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
        <Link to="/create-course" className="p-4 border rounded bg-blue-100">Create Course</Link>
        <Link to="/manage-courses" className="p-4 border rounded bg-blue-100">Manage Courses</Link>
      </div>
      <h2 className="mt-6 text-xl font-bold">My Courses</h2>
      <MyCourses role="teacher" />
    </div>
  );
};

export default TeacherDashboard;
