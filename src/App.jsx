import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(
    JSON.parse(localStorage.getItem('user')) || null
  );

  const handleLogin = (user) => {
    localStorage.setItem('user', JSON.stringify(user));
    setCurrentUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setCurrentUser(null);
  };

  return (
    <ThemeProvider>
      <Router>
        {currentUser && <Navbar user={currentUser} onLogout={handleLogout} />}
        <div className="app-container">
          <Routes>
            <Route
              path="/"
              element={currentUser ? <Home user={currentUser} /> : <Navigate to="/login" />}
            />
            <Route
              path="/login"
              element={!currentUser ? <Login onLogin={handleLogin} /> : <Navigate to="/" />}
            />
            <Route
              path="/register"
              element={!currentUser ? <Register onLogin={handleLogin} /> : <Navigate to="/" />}
            />
            <Route
              path="/profile/:username"
              element={currentUser ? <Profile currentUser={currentUser} /> : <Navigate to="/login" />}
            />
          </Routes>
        </div>
      </Router>
    </ThemeProvider>
  );
}

export default App;
