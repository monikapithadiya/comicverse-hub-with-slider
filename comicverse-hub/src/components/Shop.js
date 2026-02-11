import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Shop = ({ addToCart }) => {
  const [message, setMessage] = useState('');

  const products = [
    {
      id: 1,
      title: 'Spider-Man Action Figure',
      image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQelF2wbwt1rAWfIax55RsUVcGWB_RwZek_Nx_OvpvarYeet5jueTUEDipNbERo-vaeDWN-xjzwYvspm83WqXXkbrGZxTR-I-2BWh6v30pCe9TMEAtuFoAdWA',
      description: 'A detailed Spider-Man figure with premium joints.',
      price: '$29.99'
    },
    {
      id: 2,
      title: 'Iron Man Helmet Keychain',
      image: 'https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSjgbXLZplJ56foY8Jmgtu_9TZhRnIg2khSLtFIPH-GwNA8rcD-O_4Hp171MRLn8OrfOlu4PW38_7CX0nbq-UO-aGHFF_Ba3JjRJ-9q58BhELUyBHgDGH_1MA',
      description: 'Metal Iron Man helmet keychain collectible.',
      price: '$12.99'
    },
    {
      id: 3,
      title: 'Captain America Shield',
      image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQfxSk1GBF6kJuwZ2F_oPNxOIwJmMKxtCGeYlUCRciBbpWrN6OtiKWIv8Xkyakepga2uKmcLjpGp9lZanNMhQonWEwK6140eXi0ULW2mPoxmZEYb3uqrBgCxQ',
      description: 'Small decorative version of Cap’s iconic shield.',
      price: '$24.99'
    },
    {
      id: 4,
      title: 'Hulk Fist Plush Toy',
      image: 'https://i.ebayimg.com/images/g/UAsAAOSw1rhk~lGU/s-l400.jpg',
      description: 'Soft and fun Hulk smash fists.',
      price: '$19.99'
    },
    {
      id: 5,
      title: 'Thor’s Hammer Keychain',
      image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcTdpm7NsiroCXFaCtioCOsj6Eh2fqXfOQQDX05gaNZ9ydOhH3mC7WWvUuGFjuCb00siYwV7nYnng1e8cb2LHjHE5JsBuI45FHuEevFDhDWm2GMzEOGpACNUQA',
      description: 'Mini Mjolnir keychain for fans of thunder.',
      price: '$10.99'
    },
    {
      id: 6,
      title: 'Loki Horned Helmet',
      image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRIHQJBNaubzjPHL6f9A7NP8zTc4oTUOwvBgDwrctxXHEXuxQInRkl67CUqEKh76_njEa5EFFUpgoJUp9FaudigpIZ9mNYXaSK7sA1ER3AbwE_iHkQoy4Hp',
      description: 'Loki’s mischievous helmet in a compact toy form.',
      price: '$14.99'
    },
    {
      id: 7,
      title: 'Black Panther Claws',
      image: 'https://consumercare.hasbro.com/_next/image?url=https%3A%2F%2Fwww.hasbro.com%2Fcommon%2Fproductimages%2Fen_US%2F3DDDD5F0DB724093AA1DBE1CB56E57C9%2F68e5d0514d324f69e2d463d9ed4ed5db5cd534f2.jpg&w=1920&q=75',
      description: 'Plastic claws that resemble Black Panther’s gear.',
      price: '$18.99'
    },
    {
      id: 8,
      title: 'Doctor Strange Eye Pendant',
      image: 'https://m.media-amazon.com/images/I/61kCQ47n-kL._AC_UY1000_.jpg',
      description: 'Necklace with Eye of Agamotto pendant.',
      price: '$22.99'
    },
    {
      id: 9,
      title: 'Deadpool Bobblehead',
      image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcT5joMGcNLIJanUPdXkYuw5zY-ViriWkpEqzDb2lSPvmsN_tg4XQmrGTILpK4v59FcnmG0AoQKKVVfAj3ePWxqbkSI9Bsr-cF3M_MuhiOnSVKfnFIEmlVbi',
      description: 'Funny Deadpool bobblehead toy.',
      price: '$16.99'
    },
    {
      id: 10,
      title: 'Marvel Sticker Pack',
      image: 'https://encrypted-tbn0.gstatic.com/shopping?q=tbn:ANd9GcR-yzo2rCf7xenG-UAOddwgK4foR349AhARB04840cV-xZsjY-i-QkTVvhhX1ZCDrQUc0m3EO4p9bgwISLU5HQY0lk8SeUwAzzkDqj8VHuKeBqI5HLg7X_fkA',
      description: '20+ Marvel character stickers pack.',
      price: '$7.99'
    },
  ];

  const handleAddToCart = (item) => {
    addToCart(item);
    setMessage(`${item.title} added to cart successfully!`);
    setTimeout(() => setMessage(''), 3000);
  };

  return (
    <div style={{ padding: '2rem', backgroundColor: '#f4f4f4', minHeight: '100vh' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem', color: '#222', textAlign: 'center' }}>🛒 Shop Marvel Goodies</h2>

      {message && (
        <div style={{
          backgroundColor: '#4CAF50',
          color: 'white',
          padding: '10px 15px',
          borderRadius: '5px',
          textAlign: 'center',
          marginBottom: '1.5rem',
          fontWeight: 'bold',
          maxWidth: '600px',
          margin: '0 auto 2rem auto',
        }}>
          {message}
        </div>
      )}

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '2rem',
      }}>
        {products.map((item) => (
          <div key={item.id} style={{
            backgroundColor: '#fff',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden',
            transition: 'transform 0.3s ease',
          }}>
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: '100%',
                height: '250px',
                objectFit: 'contain',
                backgroundColor: '#f9f9f9',
              }}
            />
            <div style={{ padding: '1rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#111' }}>{item.title}</h3>
              <p style={{ fontSize: '0.95rem', color: '#555', minHeight: '60px' }}>{item.description}</p>
              <p style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#e74c3c' }}>{item.price}</p>
              <button
                onClick={() => handleAddToCart(item)}
                style={{
                  marginTop: '1rem',
                  backgroundColor: '#e74c3c',
                  color: '#fff',
                  border: 'none',
                  padding: '0.6rem 1.2rem',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  width: '100%',
                  fontWeight: '600',
                  fontSize: '1rem',
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      <div style={{ textAlign: 'center', marginTop: '3rem' }}>
        <Link
          to="/cart"
          style={{
            backgroundColor: '#2ecc71',
            color: '#fff',
            padding: '0.8rem 2rem',
            borderRadius: '6px',
            textDecoration: 'none',
            fontWeight: '600',
            fontSize: '1.1rem',
          }}
    
        >
          Go to Cart
        </Link>
      </div>
    </div>
  );
};

export default Shop;
