import React from 'react';

const Cart = ({ cartItems, removeFromCart }) => {
  // Function to handle item removal from cart
  const handleRemove = (item) => {
    removeFromCart(item);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Your Cart</h2>
      {cartItems.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cartItems.map((item, index) => (
            <div key={index} style={{ marginBottom: '1rem', padding: '1rem', background: '#f4f4f4', borderRadius: '8px' }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <img src={item.image} alt={item.title} style={{ width: '100px', height: 'auto', marginRight: '1rem' }} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <p style={{ fontSize: '1rem', color: '#333', fontWeight: 'bold' }}>${item.price}</p>
                </div>
                <button
                  onClick={() => handleRemove(item)}
                  style={{
                    marginLeft: 'auto',
                    backgroundColor: '#ff6347',
                    color: 'white',
                    border: 'none',
                    borderRadius: '6px',
                    padding: '0.5rem 1rem',
                    cursor: 'pointer',
                  }}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Cart;
