import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/register', form);
      login(res.data);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white border border-ivory shadow-xl rounded-2xl p-8">
        <h1 className="font-heading font-extrabold text-2xl text-navy text-center">Create Account</h1>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <input type="text" placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full border rounded-xl px-4 py-3 text-sm outline-none" required />
          <input type="email" placeholder="Email Address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full border rounded-xl px-4 py-3 text-sm outline-none" required />
          <input type="text" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="w-full border rounded-xl px-4 py-3 text-sm outline-none" />
          <input type="password" placeholder="Password (min 6 chars)" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} className="w-full border rounded-xl px-4 py-3 text-sm outline-none" required />
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button className="w-full bg-navy hover:bg-deepNavy text-white font-heading font-bold py-3 rounded-xl transition">Register</button>
        </form>
        <p className="text-xs text-center text-gray-500 mt-4">
          Already have an account? <Link to="/login" className="text-gold font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
}
