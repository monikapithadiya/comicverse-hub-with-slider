import React from 'react';
import { Link } from 'react-router-dom';

const Episodes = () => {
  const episodes = [
    {
      title: 'Iron Man Begins',
      description: 'Tony Stark builds the first Iron Man suit and takes on terrorists.',
      image: 'https://i.ytimg.com/vi/48_fKsdKaXE/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBpoP6KF26u0S8tMl3Cq0hKA5oOPg',
      slug: 'iron-man-begins',
    },
    {
      title: 'The Winter Soldier',
      description: 'Captain America faces off against an old friend under Hydra’s control.',
      image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8aR9HxMPICdgRhk0Hy7bI2TI2LxJgZP_u0Q&s',
      slug: 'the-winter-soldier',
    },
    {
      title: 'Avengers: Endgame',
      description: 'The Avengers must assemble again to undo the destruction caused by Thanos.',
      image: 'https://akm-img-a-in.tosshub.com/indiatoday/images/story/201904/avengers_1211_0.jpeg?VersionId=hLcQTLkq1CVnrFrfF7AkJpshgRIzD0o5&size=690:388',
      slug: 'avengers-endgame',
    },
    {
      title: 'Spider-Man: No Way Home',
      description: 'Spider-Man teams up with heroes from different universes to stop a multiverse crisis.',
      image: 'https://wallpapers.com/images/featured/spider-man-no-way-home-pictures-l3ztimmzaeeqfgir.jpg',
      slug: 'spider-man-no-way-home',
    },
    {
      title: 'Black Panther',
      description: 'T’Challa returns home to the African nation of Wakanda to take the throne after the death of his father.',
      image: 'https://nmaahc.si.edu/sites/default/files/styles/scale_crop_1920_1200/public/images/blog/2018_39_3_3_001_preview.jpeg?h=95651f9d&itok=MPSd-o72',
      slug: 'black-panther',
    },
  ];

  const containerStyle = {
    minHeight: 'calc(100vh - 120px)',
    padding: '2rem',
    textAlign: 'center',
  };

  const headingStyle = {
    fontSize: '2.5rem',
    color: '#2c3e50',
    marginBottom: '1.5rem',
  };

  const cardStyle = {
    background: '#fff',
    padding: '1.5rem',
    borderRadius: '8px',
    boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)',
    marginBottom: '2rem',
    maxWidth: '800px',
    marginLeft: 'auto',
    marginRight: 'auto',
  };

  const imageStyle = {
    width: '100%',
    maxHeight: '450px', // Ensure the image does not exceed 450px in height
    objectFit: 'cover', // This ensures the image covers the area while maintaining aspect ratio
    borderRadius: '8px',
    marginBottom: '1rem',
  };

  const buttonStyle = {
    padding: '0.7rem 1.5rem',
    backgroundColor: '#333',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    textDecoration: 'none',
    transition: 'all 0.3s ease',
  };

  const handleMouseEnter = (e) => {
    e.target.style.backgroundColor = '#ff6347';
  };

  const handleMouseLeave = (e) => {
    e.target.style.backgroundColor = '#333';
  };

  return (
    <div style={containerStyle}>
      <h2 style={headingStyle}>Episodes</h2>
      <div>
        {episodes.map((ep, index) => (
          <div key={index} style={cardStyle}>
            <img src={ep.image} alt={ep.title} style={imageStyle} />
            <h3>{ep.title}</h3>
            <p>{ep.description}</p>
            <Link
              to={`/episodes/${ep.slug}`}
              style={buttonStyle}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Watch Now
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Episodes;
