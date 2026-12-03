import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import Product from './pages/Product';
import Cart from './pages/Cart';

function App() {
  const [hasSignedUp, setHasSignedUp] = useState(false);
  const [cart, setCart] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('ecommerce-cart')) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('ecommerce-cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    setCart((currentCart) => {
      const existing = currentCart.find((item) => item.id === product.id);
      if (existing) {
        return currentCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...currentCart, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id, quantity) => {
    setCart((currentCart) =>
      quantity <= 0
        ? currentCart.filter((item) => item.id !== id)
        : currentCart.map((item) => item.id === id ? { ...item, quantity } : item)
    );
  };

  const removeFromCart = (id) => {
    setCart((currentCart) => currentCart.filter((item) => item.id !== id));
  };

  return (
    <BrowserRouter>
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Signup onSignupComplete={() => setHasSignedUp(true)} />} />
          <Route path="/signup" element={<Signup onSignupComplete={() => setHasSignedUp(true)} />} />
          <Route path="/login" element={hasSignedUp ? <Login /> : <Navigate to="/" />} />
          <Route path="/home" element={<Home cartCount={cart.reduce((sum, item) => sum + item.quantity, 0)} onAddToCart={addToCart} />} />
          <Route path="/product/:id" element={<Product onAddToCart={addToCart} />} />
          <Route path="/cart" element={<Cart cart={cart} onUpdateQuantity={updateQuantity} onRemove={removeFromCart} />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
