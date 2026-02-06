import React, { useState, useEffect } from 'react';
import { contentAPI } from '../services/api';
import Navbar from './Navbar';
import ContentRow from './ContentRow';
import '../App.css';

const Premium = () => {
  const [premium, setPremium] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPremium();
  }, []);

  const fetchPremium = async () => {
    try {
      const response = await contentAPI.getAll();
      const premiumContent = response.data.filter(c => c.isPremium);
      setPremium(premiumContent);
    } catch (error) {
      console.error('Error fetching premium content:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="App">
      <Navbar />
      <div style={{ paddingTop: '80px' }}>
        <h1 style={{ color: 'white', padding: '20px' }}>Premium Content</h1>
        {loading ? (
          <p style={{ color: 'white', textAlign: 'center' }}>Loading...</p>
        ) : (
          <ContentRow title="Exclusive Premium Content" contents={premium} />
        )}
      </div>
    </div>
  );
};

export default Premium;
