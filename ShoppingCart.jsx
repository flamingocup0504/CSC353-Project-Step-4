import React from 'react';
import { Link } from 'react-router-dom';

export default function ShoppingCart({ items, onUpdate, onRemove }) {
  // Calculate the subtotal based on price and quantity
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="card shadow-sm p-4 bg-white">
      <h2 className="fw-bold mb-4 border-bottom pb-2">Shopping Cart</h2>
      
      {items.length === 0 ? (
        <div className="text-center py-5">
          <h4>Your Mick's Store cart is empty.</h4>
          <Link to="/" className="btn btn-warning mt-3 rounded-pill fw-bold">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="row mb-4 pb-3 border-bottom align-items-center">
              
              {/* FIX: Link to item.productId instead of item.id */}
              <div className="col-md-3 text-center">
                <Link to={`/product/${item.productId}`}>
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="img-fluid rounded" 
                    style={{ maxHeight: '120px', cursor: 'pointer' }} 
                  />
                </Link>
              </div>

              {/* FIX: Link to item.productId instead of item.id */}
              <div className="col-md-5">
                <Link to={`/product/${item.productId}`} className="text-decoration-none text-dark">
                  <h5 className="fw-bold mb-1">{item.name}</h5>
                </Link>
                <p className="text-success small mb-2">In Stock</p>
                <button 
                  className="btn btn-link text-danger p-0 small text-decoration-none" 
                  onClick={() => onRemove(item.id)}
                >
                  Delete
                </button>
              </div>

              <div className="col-md-4 text-end">
                <p className="h5 fw-bold mb-2">${item.price}</p>
                <div className="d-flex justify-content-end align-items-center">
                  <label className="me-2 small">Qty:</label>
                  <select 
                    className="form-select form-select-sm w-auto" 
                    value={item.quantity}
                    onChange={(e) => onUpdate(item.id, parseInt(e.target.value))}
                  >
                    {[...Array(10).keys()].map(n => (
                      <option key={n + 1} value={n + 1}>{n + 1}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          ))}

          <div className="text-end mt-3">
            <h4 className="fw-light">
              Subtotal ({items.reduce((a, b) => a + b.quantity, 0)} items): 
              <span className="fw-bold ms-2">${total.toFixed(2)}</span>
            </h4>
            <button className="btn btn-warning rounded-pill fw-bold px-5 mt-3 shadow-sm">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}