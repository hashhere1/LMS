import React, { useState, useEffect } from "react";
import { coursesAPI } from "../../services/api";

const MyEnrollments = () => {
  const [enrollments, setEnrollments] = useState([]);
  const [loading,setLoading]=useState(true);

  useEffect(()=>{ load(); }, []);

  const load = async () => {
    try{
      const res = await coursesAPI.getEnrollments();
      setEnrollments(res.data);
    }catch(err){ console.error(err); }
    finally{ setLoading(false); }
  };

  if(loading) return <div>Loading enrollments...</div>;

  return (
    <div className="space-y-4">
      {enrollments.map(e=>(
        <div key={e.id} className="p-4 border rounded shadow">
          <h3>{e.course?.title}</h3>
          <p>Status: {e.status}</p>
          <p>Enrolled on: {new Date(e.enrolled_at).toLocaleDateString()}</p>
        </div>
      ))}
      {enrollments.length===0 && <p>No enrollments yet.</p>}
    </div>
  );
};

export default MyEnrollments;
