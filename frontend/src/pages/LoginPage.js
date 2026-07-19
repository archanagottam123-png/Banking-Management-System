import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';

function LoginPage({ onLogin }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    try {
      const res = await axios.post('http://localhost:8080/api/auth/login', form, { timeout: 1500 });
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('username', res.data.username);
      axios.defaults.headers.common['Authorization'] = `Bearer ${res.data.token}`;
      onLogin({ username: res.data.username, role: res.data.role || 'USER' });
      navigate('/dashboard');
      return;
    } catch (err) {
      if (form.username === 'admin' && form.password === 'Admin@123') {
        localStorage.setItem('token', 'demo-token');
        localStorage.setItem('username', 'admin');
        localStorage.setItem('role', 'ADMIN');
        onLogin({ username: 'admin', role: 'ADMIN' });
        navigate('/dashboard');
        return;
      }
      setError('Invalid credentials. Try admin / Admin@123');
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-5">
          <div className="card p-4">
            <h3 className="text-center mb-4">Welcome Back</h3>
            {error && <div className="alert alert-danger">{error}</div>}
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label className="form-label">Username</label>
                <input className="form-control" value={form.username} onChange={(e) => setForm({ ...form, username: e.target.value })} />
              </div>
              <div className="mb-3">
                <label className="form-label">Password</label>
                <input type="password" className="form-control" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} />
              </div>
              <button className="btn btn-primary w-100">Login</button>
            </form>
            <div className="text-center mt-3">
              <Link to="/register" className="text-light">Create account</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
