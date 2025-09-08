import React, { useState } from 'react';
import { authAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const Signup = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', email: '', first_name: '', last_name: '', password: '', grade: '' });
  const [error, setError] = useState('');

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      await authAPI.signup(form);
      alert('Registration successful!');
      navigate('/login');
    } catch(err) {
      setError(err.response?.data?.detail || 'Signup failed.');
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold text-center mb-4">Signup</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          {['username','email','first_name','last_name','password','grade'].map(field => (
            <input
              key={field}
              name={field}
              type={field==='password'?'password':'text'}
              placeholder={field.replace('_',' ').toUpperCase()}
              onChange={handleChange}
              required
              className="w-full border p-2 rounded"
            />
          ))}
          <button type="submit" className="w-full bg-green-600 text-white py-2 rounded">Signup</button>
        </form>
        {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
      </div>
    </div>
  );
};

export default Signup;
