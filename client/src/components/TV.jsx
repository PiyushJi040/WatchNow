import React, { useState, useEffect } from 'react';
import { contentAPI } from '../services/api';
import Navbar from './Navbar';
import ContentRow from './ContentRow';
import '../App.css';

const TV = () => {
  const [shows, setShows] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchShows();
  }, []);

  const fetchShows = async () => {
    try {
      const response = await contentAPI.getAll({ type: 'tv-show' });
      setShows(response.data);
    } catch (error) {
      console.error('Error fetching TV shows:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <Navbar />
      <div style={{ paddingTop: '80px' }}>
        <h1 style={{ color: 'white', padding: '20px' }}>TV Shows</h1>
        {loading ? (
          <p style={{ color: 'white', textAlign: 'center' }}>Loading...</p>
        ) : (
          <ContentRow title="Popular TV Shows" contents={shows} />
        )}
      </div>
    </div>
  );
};

export default TV;
