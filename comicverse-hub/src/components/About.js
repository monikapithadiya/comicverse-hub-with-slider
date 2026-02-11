
import { Link } from 'react-router-dom';

import React from 'react';

const About = () => {
  return (
    <div style={{ padding: '2rem', backgroundColor: '#f9f9f9' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1.5rem', textAlign: 'center' }}>
        About ComicVerseHub
      </h2>

      <p style={{ fontSize: '1.2rem', color: '#333', lineHeight: '1.6' }}>
        Welcome to ComicVerseHub – the ultimate online destination for all comic book lovers! Whether you're
        into Marvel, DC, or indie comics, we've got something for everyone. Explore our wide selection of comics,
        merchandise, and collectibles that bring your favorite characters to life. 
      </p>

      <h3 style={{ fontSize: '1.5rem', marginTop: '2rem', color: '#333' }}>
        Our Mission
      </h3>
      <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.6' }}>
        At ComicVerseHub, our mission is to provide comic enthusiasts with a place to shop for the latest comic books,
        action figures, and merchandise at competitive prices. We're passionate about comics and work hard to bring
        our community the best products available.
      </p>

      <h3 style={{ fontSize: '1.5rem', marginTop: '2rem', color: '#333' }}>
        Why Choose Us?
      </h3>
      <ul style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.6' }}>
        <li>Huge selection of comics and collectibles from Marvel, DC, and indie publishers.</li>
        <li>Fast shipping and secure checkout process.</li>
        <li>Exclusive merchandise only available at ComicVerseHub.</li>
        <li>Great customer support to assist with your needs.</li>
      </ul>

      <h3 style={{ fontSize: '1.5rem', marginTop: '2rem', color: '#333' }}>
        Get in Touch
      </h3>
      <p style={{ fontSize: '1.1rem', color: '#555', lineHeight: '1.6' }}>
        Have questions? Feel free to reach out to us via email at <strong>support@comicversehub.com</strong>.
        We'd love to hear from you!
      </p>
    </div>
  );
};

export default About;
