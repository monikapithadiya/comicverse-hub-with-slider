import React from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

const ImageSlider = ({ featured }) => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  const slideContainerStyle = {
    textAlign: 'center',
    padding: '1.5rem',
    boxSizing: 'border-box',
    overflow: 'hidden',
    position: 'relative',
    borderRadius: '12px',
  };

  const imageStyle = {
    width: '100%',
    height: '700px', // Ensure the height is fixed to prevent scrolling
    objectFit: 'cover', // Ensure the image covers the entire area without distortion
    borderRadius: '12px',
    transition: 'transform 0.4s ease-in-out',
    cursor: 'pointer',
  };

  const titleStyle = {
    position: 'absolute',
    bottom: '20px',
    left: '20px',
    fontSize: '2rem',
    color: 'white',
    fontWeight: 'bold',
    textShadow: '2px 2px 4px rgba(0, 0, 0, 0.5)',
  };

  const descStyle = {
    position: 'absolute',
    bottom: '50px',
    left: '20px',
    fontSize: '1rem',
    color: '#ddd',
    maxWidth: '90%',
    lineHeight: '1.6',
  };

  return (
    <Slider {...settings}>
      {featured.map((comic, index) => (
        <div key={index} style={slideContainerStyle}>
          <div
            style={{
              ...imageStyle,
              backgroundImage: `url(${comic.image})`,
              backgroundSize: 'cover', // Ensure the image covers the area without being cut off
              backgroundPosition: 'center', // Position the image to the center of the container
            }}
          ></div>
          <h3 style={titleStyle}>{comic.title}</h3>
          <p style={descStyle}>{comic.description}</p>
        </div>
      ))}
    </Slider>
  );
};

export default ImageSlider;
