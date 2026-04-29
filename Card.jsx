import React from 'react';
import { Link } from 'react-router-dom';

export default function Card({ product, onAdd }) {
  return (
    <div className="card h-100 border-0 shadow-sm">
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
        <img 
          src={product.image} 
          className="card-img-top p-3" 
          style={{height: '180px', objectFit: 'contain', cursor: 'pointer'}} 
          alt={product.name} 
        />
        <div className="card-body">
          <h5 className="card-title fw-bold">{product.name}</h5>
          <p className="card-text text-muted small">{product.description}</p>
        </div>
      </Link>
      <div className="card-body pt-0 mt-auto">
        <p className="h5 fw-bold text-success">${product.price}</p>
        <button className="btn btn-warning w-100 rounded-pill fw-bold" onClick={() => onAdd(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}