import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function NavBar({ cartCount, onSearch }) {
  const navigate = useNavigate();

  return (
    <nav className="navbar navbar-dark bg-dark sticky-top py-3">
      <div className="container">
        {/* Clickable Logo: Navigates back to the Home page */}
        <Link to="/" className="navbar-brand fw-bold text-warning fs-3 text-decoration-none">
          MICK'S STORE
        </Link>

        {/* Search Bar: Filters products in the Home component[cite: 3, 5] */}
        <div className="flex-grow-1 mx-4">
          <input 
            type="text" 
            className="form-control" 
            placeholder="Search Mick's Store..." 
            onChange={(e) => onSearch(e.target.value)} 
          />
        </div>

        <div className="d-flex align-items-center">
          {/* Profile Link: Leads to the new Profile page */}
          <Link to="/profile" className="text-white text-decoration-none me-4">
            <div className="small">Hello, Mick</div>
            <div className="fw-bold">Account & Lists</div>
          </Link>
          
          {/* Cart Link: Shows the current count of items[cite: 2, 4] */}
          <Link to="/cart" className="text-white position-relative text-decoration-none">
            <span className="fs-2">🛒</span>
            {cartCount > 0 && (
              <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning text-dark">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}