import React from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

const Navbar = ({ user, onLogout }) => {
  const { darkMode, toggleTheme } = useTheme();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-logo">Instagram</Link>

      <div className="navbar-actions">
        <button className="btn btn-outline" onClick={toggleTheme}>
          {darkMode ? '☀️ Light' : '🌙 Dark'}
        </button>
        <Link to={`/profile/${user.username}`} className="btn btn-outline">
          👤 {user.username}
        </Link>
        <button className="btn btn-danger" onClick={onLogout}>
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
