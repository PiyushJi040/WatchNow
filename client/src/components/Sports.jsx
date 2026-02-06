import React, { useState, useEffect } from 'react';
import { contentAPI } from '../services/api';
import Navbar from './Navbar';
import ContentRow from './ContentRow';
import '../App.css';

const Sports = () => {
  const [sports, setSports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSports();
  }, []);

  const fetchSports = async () => {
    try {
      const response = await contentAPI.getAll({ type: 'sports' });
      setSports(response.data);
    } catch (error) {
      console.error('Error fetching sports:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <Navbar />
      <div style={{ paddingTop: '80px' }}>
        <h1 style={{ color: 'white', padding: '20px' }}>Sports</h1>
        {loading ? (
          <p style={{ color: 'white', textAlign: 'center' }}>Loading...</p>
        ) : (
          <ContentRow title="Live Sports" contents={sports} />
        )}
      </div>
    </div>
  );
};

export default Sports;
