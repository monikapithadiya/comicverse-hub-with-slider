import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Admin Login Component
export const AdminLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (email === 'admin@comicverse.com' && password === 'admin123') {
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '100px auto',
      padding: '40px',
      background: '#fff',
      borderRadius: '10px',
      boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
      textAlign: 'center'
    }}>
      <h2>Admin Login</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Enter email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            width: '100%',
            margin: '10px 0',
            padding: '12px',
            border: '1px solid #ccc',
            borderRadius: '6px'
          }}
        />
        <input
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{
            width: '100%',
            margin: '10px 0',
            padding: '12px',
            border: '1px solid #ccc',
            borderRadius: '6px'
          }}
        />
        <button
          type="submit"
          style={{
            padding: '10px 20px',
            backgroundColor: '#222',
            color: 'white',
            border: 'none',
            cursor: 'pointer',
            borderRadius: '6px'
          }}
        >
          Login
        </button>
        {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}
      </form>
    </div>
  );
};

// Admin Panel Component
export const AdminPanel = () => {
  const navigate = useNavigate();
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  useEffect(() => {
    if (!isAdmin) {
      navigate('/admin-login');
    }
  }, [isAdmin, navigate]);

  const buttonStyle = {
    margin: '10px',
    padding: '15px 30px',
    fontSize: '16px',
    backgroundColor: '#222',
    color: '#fff',
    border: 'none',
    cursor: 'pointer',
    borderRadius: '8px',
    transition: '0.3s'
  };
  return (
    <div
  style={{
    padding: '40px',
    minHeight: '100vh',
    textAlign: 'center',
    backgroundImage: "url('/images/bg-image.avif')",
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    color: '#fff'
  }}
>

      <h1>Admin Panel</h1>
      <div style={{ margin: '20px' }}>
        <button style={buttonStyle}>Add New Comic</button>
        <button style={buttonStyle}>Manage Characters</button>
        <button style={buttonStyle}>Manage Episodes</button>
        <button style={buttonStyle}>View Orders</button>
        <button
          style={{ ...buttonStyle, backgroundColor: 'crimson' }}
          onClick={() => {
            localStorage.removeItem('isAdmin');
            navigate('/admin-login');
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};
   