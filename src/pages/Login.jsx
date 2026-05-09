import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Login = ({ onLogin }) => {
  const [form, setForm] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError('Please fill in all fields.');
      return;
    }
    // Simulate login — replace with real API call
    const user = { username: form.username, id: Date.now() };
    onLogin(user);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Instagram</h2>
        {error && <p style={{ color: 'red', marginBottom: 12, fontSize: 13 }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              name="username"
              type="text"
              placeholder="Username"
              value={form.username}
              onChange={handleChange}
            />
          </div>
          <div className="form-group">
            <input
              name="password"
              type="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }}>
            Log In
          </button>
        </form>
      </div>
      <div className="auth-box" style={{ padding: '16px', textAlign: 'center' }}>
        <p className="auth-link">
          Don't have an account? <Link to="/register">Sign up</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
