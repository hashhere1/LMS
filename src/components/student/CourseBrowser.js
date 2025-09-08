import React, { useState, useEffect } from "react";
import { coursesAPI } from "../../services/api";

const CourseBrowser = () => {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(()=>{ loadCourses(); }, []);

  const loadCourses = async () => {
    try{
      const res = await coursesAPI.browse();
      setCourses(res.data);
    }catch(err){ console.error(err); }
    finally{ setLoading(false); }
  };

  const handleEnroll = async (courseId) => {
    try { await coursesAPI.enroll(courseId); alert('Enrolled!'); }
    catch(err){ alert(err.response?.data?.detail || 'Failed to enroll.'); }
  };

  if(loading) return <div>Loading courses...</div>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {courses.map(c=>(
        <div key={c.id} className="p-4 border rounded shadow">
          <h3>{c.title}</h3>
          <p>Code: {c.course_code}</p>
          <button onClick={()=>handleEnroll(c.id)} className="bg-green-500 text-white px-2 py-1 rounded mt-2">Enroll</button>
        </div>
      ))}
    </div>
  );
};

export default CourseBrowser;
