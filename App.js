import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import { ToastContainer, toast } from 'react-toastify'; // Added for popup effect
import 'react-toastify/dist/ReactToastify.css'; // Necessary CSS for the popup
import NavBar from './components/NavBar';
import Card from './components/Card';
import ShoppingCart from './components/ShoppingCart';
import ProductDetail from './components/ProductDetail';
import Profile from './pages/Profile';

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  const API_URL = 'http://localhost:5000';

  useEffect(() => {
    fetch(`${API_URL}/products`).then(res => res.json()).then(setProducts);
    fetch(`${API_URL}/cart`).then(res => res.json()).then(setCart);
  }, []);

  const addToCart = (product) => {
    const existingItem = cart.find(item => item.productId === product.id);

    if (existingItem) {
      fetch(`${API_URL}/cart/${existingItem.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: existingItem.quantity + 1 })
      })
      .then(res => res.json())
      .then(updated => {
        setCart(cart.map(item => item.id === updated.id ? updated : item));
        toast.info(`Increased quantity of ${product.name}`); // Popup for existing item
      });
    } else {
      const cartItem = { ...product, productId: product.id, quantity: 1 };
      
      fetch(`${API_URL}/cart`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(cartItem)
      })
      .then(res => res.json())
      .then(newItem => {
        setCart([...cart, newItem]);
        toast.success(`${product.name} added to cart!`, { // Popup for new item
          position: "bottom-right",
          autoClose: 3000,
          theme: "colored",
        });
      });
    }
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return removeFromCart(id);
    fetch(`${API_URL}/cart/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ quantity: newQuantity })
    })
    .then(res => res.json())
    .then(updated => setCart(cart.map(item => item.id === id ? updated : item)));
  };

  const removeFromCart = (id) => {
    const itemToRemove = cart.find(item => item.id === id);
    fetch(`${API_URL}/cart/${id}`, { method: 'DELETE' })
      .then(() => {
        setCart(cart.filter(item => item.id !== id));
        toast.error(`${itemToRemove?.name || 'Item'} removed from cart`, { // Popup for removal
          position: "bottom-right",
          autoClose: 2000,
        });
      });
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Router>
      <div className="bg-light min-vh-100 pb-5">
        <NavBar 
          cartCount={cart.reduce((sum, i) => sum + i.quantity, 0)} 
          onSearch={setSearchQuery} 
        />
        
        {/* This component manages the actual display of popups */}
        <ToastContainer /> 
        
        <div className="container mt-4">
          <Routes>
            <Route path="/" element={
              <div className="row">
                <div className="col-12 text-center mb-4">
                  <h2 className="fw-bold">Mick's Top Picks</h2>
                </div>
                {filteredProducts.map(p => (
                  <div className="col-md-4 mb-4" key={p.id}>
                    <Card product={p} onAdd={addToCart} />
                  </div>
                ))}
              </div>
            } />
            <Route path="/profile" element={<Profile />} />
            <Route path="/product/:id" element={<ProductDetail onAdd={addToCart} />} />
            <Route path="/cart" element={
              <div className="row justify-content-center">
                <div className="col-lg-8">
                  <ShoppingCart items={cart} onUpdate={updateQuantity} onRemove={removeFromCart} />
                </div>
              </div>
            } />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;