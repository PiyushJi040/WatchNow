import React from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <img src="/logo.png" className="brand-logo" alt="logo" />
      <ul className="nav-links">
        <li className="nav-item"><Link to="/tv">TV</Link></li>
        <li className="nav-item"><Link to="/movies">Movies</Link></li>
        <li className="nav-item"><Link to="/sports">Sports</Link></li>
        <li className="nav-item"><Link to="/premium">Premium</Link></li>
      </ul>
      <div className="right-container">
        <input type="text" className="search-box" placeholder="search" />
        <Link to="/subscription" className="sub-btn">Subscribe</Link>
        <Link to="/login" className="login-link">login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
