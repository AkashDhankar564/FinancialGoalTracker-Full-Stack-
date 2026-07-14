import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { getUserRole } from '../utils/auth';
import { API_BASE_URL } from '../api/config';

function Login() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/login`, {
        username: form.username.trim(),
        password: form.password
      });

      if (!response.data?.token) {
        throw new Error('Login succeeded but no token was returned');
      }

      localStorage.setItem('token', response.data.token);
      window.dispatchEvent(new Event('authChange'));

      const role = getUserRole();
      navigate(role === 'ADMIN' ? '/admin' : '/dashboard', { replace: true });
    } catch (error) {
      const detail =
        error.response?.data?.message ||
        (typeof error.response?.data === 'string' ? error.response.data : null) ||
        (error.code === 'ERR_NETWORK'
          ? 'Cannot reach the server. The backend may be starting up — try again in a minute.'
          : error.message) ||
        'Invalid credentials';
      alert(detail);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h2 className="text-center mb-4">Login</h2>
      <form onSubmit={handleSubmit} className="border p-4 rounded shadow-sm bg-light">
        <div className="form-group mb-3">
          <label>Username</label>
          <input type="text" className="form-control" name="username" value={form.username} onChange={handleChange} required />
        </div>
        <div className="form-group mb-4">
          <label>Password</label>
          <input type="password" className="form-control" name="password" value={form.password} onChange={handleChange} required />
        </div>
        <button type="submit" className="btn btn-primary w-100" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
        <p className="mt-3 text-center">
          <button type="button" className="btn btn-outline-secondary" onClick={() => navigate('/register')}>
            New user? Register here
          </button>
        </p>
      </form>
    </div>
  );
}

export default Login;
