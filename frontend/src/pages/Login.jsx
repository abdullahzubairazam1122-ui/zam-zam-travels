import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post('/auth/login', { email, password });
      login(res.data);
      navigate(res.data.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <div className="bg-white border border-ivory shadow-xl rounded-2xl p-8">
        <h1 className="font-heading font-extrabold text-2xl text-navy text-center">Welcome Back</h1>
        <p className="text-xs text-gray-500 text-center mt-1">Sign in to Zam Zam Travels</p>
        <form onSubmit={handleSubmit} className="space-y-4 mt-6">
          <input type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full border rounded-xl px-4 py-3 text-sm outline-none" required />
          <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} className="w-full border rounded-xl px-4 py-3 text-sm outline-none" required />
          {error && <p className="text-xs text-red-600">{error}</p>}
          <button className="w-full bg-navy hover:bg-deepNavy text-white font-heading font-bold py-3 rounded-xl transition">Login</button>
        </form>
        <p className="text-xs text-center text-gray-500 mt-4">
          New here? <Link to="/register" className="text-gold font-semibold">Create Account</Link>
        </p>
      </div>
    </div>
  );
}
