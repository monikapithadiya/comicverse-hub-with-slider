import React, { useEffect, useState } from 'react';

const Characters = () => {
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    // Static Marvel-style characters
    const marvelCharacters = [
      { name: 'Iron Man', image: 'https://cdn.britannica.com/50/182850-050-8B0F87B3/Robert-Downey-Jr-Iron-Man-film-Tony.jpg' },
      { name: 'Captain America', image: 'https://www.cnet.com/a/img/resize/8d159fb0c99a75843d3585dd2ae8cc9e6fa12773/hub/2017/08/03/75c3b0ae-5a2d-4d75-b72b-055247b4378f/marvelinfinitywar-captainamerica.jpg?auto=webp&fit=crop&height=1200&width=1200' },
      { name: 'Thor', image: 'https://upload.wikimedia.org/wikipedia/en/3/3c/Chris_Hemsworth_as_Thor.jpg' },
      { name: 'Hulk', image: 'https://cosmicbook.news/wp-content/uploads/2025/01/marvel-world-war-hulk-rumors.webp' },
      { name: 'Black Widow', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSM4kW3BrMXn_IZWlNps_Rgy63gCs5rmBD1ag&s' },
      { name: 'Hawkeye', image: 'https://images.immediate.co.uk/production/volatile/sites/3/2019/07/avengers-8bb66cd.jpg?quality=90&resize=727,485' },
      { name: 'Spider-Man', image: 'https://cdn.mos.cms.futurecdn.net/3JCaEkiSwWKAwgLMjpChF3-1200-80.jpg' },
      { name: 'Doctor Strange', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCpml8aIQYKKgOGxYEtSwf1vvj9arVp_dfyQ&s' },
      { name: 'Black Panther', image: 'https://nmaahc.si.edu/sites/default/files/styles/scale_crop_1920_1200/public/images/blog/2018_39_3_3_001_preview.jpeg?h=95651f9d&itok=MPSd-o72' },
      { name: 'Scarlet Witch', image:'https://img.etimg.com/thumb/width-1200,height-900,imgsize-65022,resizemode-75,msid-105880833/news/international/us/is-scarlet-witch-making-a-comeback-in-2024s-wandavision-spin-off.jpg' },
    ];
    setCharacters(marvelCharacters);
  }, []);

  const containerStyle = {
    minHeight: 'calc(100vh - 120px)',
    padding: '2rem',
    background: 'linear-gradient(to right, #f0f0f0, #e0e0e0)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  const gridStyle = {
    display: 'grid',
    gridTemplateColumns: 'repeat(5, 1fr)',
    gap: '1.5rem',
    width: '100%',
    maxWidth: '1400px',
  };

  const cardStyle = {
    backgroundColor: '#fff',
    borderRadius: '12px',
    boxShadow: '0 10px 20px rgba(0,0,0,0.1)',
    overflow: 'hidden',
    textAlign: 'center',
    transition: 'transform 0.3s ease',
  };

  const imageStyle = {
    width: '100%',
    height: '220px',
    objectFit: 'cover',
  };

  const nameStyle = {
    padding: '1rem',
    fontSize: '1.2rem',
    fontWeight: 'bold',
    color: '#333',
  };

  return (
    <div style={containerStyle}>
     
      <div style={gridStyle}>
        {characters.map((char, idx) => (
          <div
            key={idx}
            style={cardStyle}
            onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.03)'}
            onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            <img src={char.image} alt={char.name} style={imageStyle} />
            <div style={nameStyle}>{char.name}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Characters;
