import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Header = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  // Admin check
  const isAdmin = localStorage.getItem('isAdmin') === 'true';

  // Handle logout
  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/'); // Redirect to home page after logout
  };

  return (
    <nav
      style={{
        backgroundColor: '#222',
        padding: '1rem 2rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '1.5rem',
        position: 'sticky',
        top: 0,
        zIndex: 1000,
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Link
        to="/"
        style={{
          color: '#fff',
          fontSize: '1.8rem',
          fontWeight: 'bold',
          textDecoration: 'none',
          letterSpacing: '1px',
          transition: 'color 0.3s ease',
        }}
        onMouseEnter={(e) => e.target.style.color = '#ffcc00'}
        onMouseLeave={(e) => e.target.style.color = '#fff'}
      >
        ComicVerseHub
      </Link>

      <div style={{ display: 'flex', gap: '1.5rem' }}>
        <Link
          to="/"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontSize: '1.1rem',
            fontWeight: '500',
            transition: 'color 0.3s ease, text-decoration 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.color = '#ffcc00';
            e.target.style.textDecoration = 'underline';
          }}
          onMouseLeave={(e) => {
            e.target.style.color = 'white';
            e.target.style.textDecoration = 'none';
          }}
        >
          Home
        </Link>
        <Link
          to="/episodes"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontSize: '1.1rem',
            fontWeight: '500',
            transition: 'color 0.3s ease, text-decoration 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.color = '#ffcc00';
            e.target.style.textDecoration = 'underline';
          }}
          onMouseLeave={(e) => {
            e.target.style.color = 'white';
            e.target.style.textDecoration = 'none';
          }}
        >
          Episodes
        </Link>
        <Link
          to="/characters"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontSize: '1.1rem',
            fontWeight: '500',
            transition: 'color 0.3s ease, text-decoration 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.color = '#ffcc00';
            e.target.style.textDecoration = 'underline';
          }}
          onMouseLeave={(e) => {
            e.target.style.color = 'white';
            e.target.style.textDecoration = 'none';
          }}
        >
          Characters
        </Link>
        <Link
          to="/shop"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontSize: '1.1rem',
            fontWeight: '500',
            transition: 'color 0.3s ease, text-decoration 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.color = '#ffcc00';
            e.target.style.textDecoration = 'underline';
          }}
          onMouseLeave={(e) => {
            e.target.style.color = 'white';
            e.target.style.textDecoration = 'none';
          }}
        >
          Shop
        </Link>
        <Link
          to="/about"
          style={{
            color: 'white',
            textDecoration: 'none',
            fontSize: '1.1rem',
            fontWeight: '500',
            transition: 'color 0.3s ease, text-decoration 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.color = '#ffcc00';
            e.target.style.textDecoration = 'underline';
          }}
          onMouseLeave={(e) => {
            e.target.style.color = 'white';
            e.target.style.textDecoration = 'none';
          }}
        >
          About Us
        </Link>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        {isAdmin ? (
          <>
            <Link
              to="/admin"
              style={{
                color: 'white',
                fontSize: '1.1rem',
                textDecoration: 'none',
                fontWeight: '500',
                transition: 'color 0.3s ease',
              }}
            >
              Admin Panel
            </Link>
            <button
              onClick={handleLogout}
              style={{
                backgroundColor: 'crimson',
                color: 'white',
                border: 'none',
                padding: '10px 20px',
                cursor: 'pointer',
                borderRadius: '6px',
                fontSize: '1rem',
                transition: 'background-color 0.3s ease',
              }}
              onMouseEnter={(e) => e.target.style.backgroundColor = '#ff5733'}
              onMouseLeave={(e) => e.target.style.backgroundColor = 'crimson'}
            >
              Logout
            </button>
          </>
        ) : (
          <Link
            to="/admin-login"
            style={{
              color: 'white',
              fontSize: '1.1rem',
              textDecoration: 'none',
              fontWeight: '500',
              transition: 'color 0.3s ease',
            }}
          >
            Admin Login
          </Link>
        )}

        <Link
          to="/cart"
          style={{
            position: 'relative',
            color: 'white',
            fontSize: '1.8rem',
            transition: 'transform 0.3s ease',
          }}
          onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
          onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
        >
          🛒
          {cartItems?.length > 0 && (
            <span
              style={{
                position: 'absolute',
                top: '-8px',
                right: '-8px',
                backgroundColor: '#f39c12',
                color: 'white',
                borderRadius: '50%',
                padding: '0.2rem 0.5rem',
                fontSize: '0.9rem',
              }}
            >
              {cartItems.length}
            </span>
          )}
        </Link>
      </div>
    </nav>
  );
};

export default Header;
