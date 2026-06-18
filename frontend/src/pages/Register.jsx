import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api/axiosInstance';
import { useAuth } from '../context/AuthContext';
import InputField from '../components/InputField';

export default function Register() {
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  function validate() {
    const e = {};
    if (!form.username.trim()) e.username = 'Username is required';
    if (!form.email.trim()) e.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email format';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Minimum 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    return e;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const e2 = validate();
    if (Object.keys(e2).length) { setErrors(e2); return; }
    setLoading(true);
    setApiError('');
    try {
      const { data } = await api.post('/auth/register', {
        username: form.username, email: form.email, password: form.password,
      });
      login(data.token, data.user);
      navigate('/');
    } catch (err) {
      setApiError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  }

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-white rounded-2xl shadow-md p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Create an account</h1>
        {apiError && <p className="bg-red-50 text-red-600 text-sm rounded p-3 mb-4">{apiError}</p>}
        <form onSubmit={handleSubmit} className="space-y-4">
          <InputField label="Username" value={form.username} onChange={set('username')} error={errors.username} />
          <InputField label="Email" type="email" value={form.email} onChange={set('email')} error={errors.email} />
          <InputField label="Password" type="password" value={form.password} onChange={set('password')} error={errors.password} />
          <InputField label="Confirm Password" type="password" value={form.confirm} onChange={set('confirm')} error={errors.confirm} />
          <button disabled={loading}
            className="w-full bg-primary text-white rounded-lg py-2.5 font-semibold hover:bg-primary-dark disabled:opacity-60">
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>
        <p className="text-center text-sm text-gray-500 mt-4">
          Already have an account? <Link to="/login" className="text-primary font-medium hover:underline">Login</Link>
        </p>
      </div>
    </div>
  );
}
