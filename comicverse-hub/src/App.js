import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Home from './components/Home';
import Episodes from './components/Episodes';
import EpisodeDetail from './components/EpisodeDetail';
import Characters from './components/Characters';
import Shop from './components/Shop';
import Cart from './components/Cart';
import About from './components/About';
import Header from './components/Header';
import Footer from './components/Footer';
import { AdminLogin, AdminPanel } from './components/AdminLogin'; // Correct import

const App = () => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    setCartItems([...cartItems, item]);
  };

  const removeFromCart = (itemToRemove) => {
    setCartItems(cartItems.filter(item => item !== itemToRemove));



    
  };

  return (
    <Router>
      <Header cartItems={cartItems} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/episodes" element={<Episodes />} />
        <Route path="/episodes/:slug" element={<EpisodeDetail />} />
        <Route path="/characters" element={<Characters />} />
        <Route path="/shop" element={<Shop addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cartItems={cartItems} removeFromCart={removeFromCart} />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="*" element={<About />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;
