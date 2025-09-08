import React, { useState, useEffect } from 'react';
import { coursesAPI } from '../../services/api';

const MyCourses = ({ role }) => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{ loadCourses(); }, []);

  const loadCourses = async () => {
    setLoading(true);
    try {
      let res;
      if(role==='student') res = await coursesAPI.getEnrollments();
      else if(role==='teacher') res = await coursesAPI.myTeachingCourses();
      else if(role==='admin') res = await coursesAPI.allCourses();
      setCourses(res.data);
    } catch(err) { console.error(err); }
    finally{ setLoading(false); }
  };

  const handleDrop = async (courseId, studentId=null) => {
    try{
      if(role==='student') await coursesAPI.drop(courseId);
      else await coursesAPI.removeStudent(studentId);
      alert('Operation successful!');
      loadCourses();
    }catch(err){ alert(err.response?.data?.detail || 'Failed'); }
  };

  if(loading) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {courses.map(course=>(
        <div key={course.id} className="p-4 border rounded">
          <h3>{course.title}</h3>
          <p>Code: {course.course_code}</p>
          {role==='student' && <button onClick={()=>handleDrop(course.id)} className="bg-red-500 text-white px-2 py-1 rounded">Drop</button>}
          {(role==='teacher'||role==='admin') && course.enrolled_students?.map(s=>(
            <div key={s.id} className="flex justify-between mt-1">
              <span>{s.student_name}</span>
              <button onClick={()=>handleDrop(course.id,s.id)} className="bg-red-500 text-white px-2 py-1 rounded">Remove</button>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MyCourses;
