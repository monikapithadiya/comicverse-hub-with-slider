import React, { useEffect, useState } from 'react';
import ImageSlider from './ImageSlider';

const Home = () => {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetch('/comics.json')
      .then(res => res.json())
      .then(data => setFeatured(data.featured))
      .catch(err => console.error('Failed to load JSON:', err));
  }, []);

  const containerStyle = {
    minHeight: '80vh',
    padding: '2rem',
    textAlign: 'center',
    backgroundImage: 'url("https://images.alphacoders.com/128/1286361.jpg")', // 🔄 Replace with your actual image
    backgroundSize: 'cover',
    backgroundRepeat: 'no-repeat',
    backgroundPosition: 'center',
    color: '#fff',
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    overflow: 'hidden',
  };

  const headingStyle = {
    fontSize: '3.5rem',
    fontWeight: 'bold',
    marginTop: '0.5rem',
    textShadow: '2px 2px 4px rgba(227, 222, 222, 0.6)',
  };

  const paragraphStyle = {
    fontSize: '1.5rem',
    maxWidth: '800px',
    margin: '0 auto 2rem',
    lineHeight: '1.6',
    textShadow: '1px 1px 2px rgba(241, 230, 230, 0.5)',
  };

  return (
    <div style={containerStyle}>
      <h1 style={headingStyle}>Welcome to Comic Verse Hub</h1>
      <p style={paragraphStyle}>
        Get ready for wild adventures and epic battles!
      </p>
      <ImageSlider featured={featured} />
    </div>
  );
};

export default Home;
