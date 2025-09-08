import React, { useState } from 'react';
import { coursesAPI } from '../../services/api';

const CreateCourse = () => {
  const [form, setForm] = useState({ title:'', course_code:'', start_date:'', end_date:'' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      await coursesAPI.createCourse(form);
      alert('Course created!');
      setForm({ title:'', course_code:'', start_date:'', end_date:'' });
    } catch(err) {
      alert(err.response?.data?.detail || 'Failed to create course.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2 p-4 border rounded">
      {Object.keys(form).map(key => (
        <input
          key={key}
          type={key.includes('date') ? 'date' : 'text'}
          placeholder={key.replace('_',' ')}
          value={form[key]}
          onChange={e => setForm({...form, [key]: e.target.value})}
          className="w-full border p-2 rounded"
          required
        />
      ))}
      <button type="submit" disabled={loading} className="bg-blue-600 text-white py-2 px-4 rounded">
        {loading?'Creating...':'Create Course'}
      </button>
    </form>
  );
};

export default CreateCourse;
