import React from 'react';

const Footer = () => {
  const footerStyle = {
    backgroundColor: '#333',
    color: 'white',
    textAlign: 'center',
    padding: '1rem',
    width: '100%',
    marginTop: 'auto',
    position: 'fixed',
    bottom: '0',
    hight: '40px',
  };

  return (
    <footer style={footerStyle}>
      <p>&copy; 2025 Comic Verse Hub. All rights reserved.</p>
    </footer>
  );
};

export default Footer;
