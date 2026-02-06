import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { contentAPI } from '../services/api';
import './Navbar.css';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    if (e.key === 'Enter' && searchQuery.trim()) {
      try {
        const response = await contentAPI.getAll({ search: searchQuery });
        navigate('/', { state: { searchResults: response.data, query: searchQuery } });
      } catch (error) {
        console.error('Search error:', error);
      }
    }
  };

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
        <input 
          type="text" 
          className="search-box" 
          placeholder="search" 
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyPress={handleSearch}
        />
        <Link to="/subscription" className="sub-btn">Subscribe</Link>
        <Link to="/login" className="login-link">login</Link>
      </div>
    </nav>
  );
};

export default Navbar;
