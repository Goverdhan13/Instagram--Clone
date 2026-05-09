import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Register = ({ onLogin }) => {
  const [form, setForm] = useState({ username: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.username || !form.email || !form.password) {
      setError('All fields are required.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    // Simulate registration — replace with real API call
    const user = { username: form.username, email: form.email, id: Date.now() };
    onLogin(user);
  };

  return (
    <div className="auth-container">
      <div className="auth-box">
        <h2>Instagram</h2>
        <p style={{ textAlign: 'center', color: '#8e8e8e', marginBottom: 16, fontSize: 13 }}>
          Sign up to see photos from your friends.
        </p>
        {error && <p style={{ color: 'red', marginBottom: 12, fontSize: 13 }}>{error}</p>}
        <form onSubmit={handleSubmit}>
          {['username', 'email', 'password', 'confirm'].map(field => (
            <div className="form-group" key={field}>
              <input
                name={field}
                type={field.includes('password') || field === 'confirm' ? 'password' : 'text'}
                placeholder={field === 'confirm' ? 'Confirm Password' : field.charAt(0).toUpperCase() + field.slice(1)}
                value={form[field]}
                onChange={handleChange}
              />
            </div>
          ))}
          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: 8 }}>
            Sign Up
          </button>
        </form>
      </div>
      <div className="auth-box" style={{ padding: '16px', textAlign: 'center' }}>
        <p className="auth-link">
          Already have an account? <Link to="/login">Log in</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
