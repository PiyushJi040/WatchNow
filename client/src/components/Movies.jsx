import React, { useState, useEffect } from 'react';
import { contentAPI } from '../services/api';
import Navbar from './Navbar';
import ContentRow from './ContentRow';
import '../App.css';

const Movies = () => {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const response = await contentAPI.getAll({ type: 'movie' });
      setMovies(response.data);
    } catch (error) {
      console.error('Error fetching movies:', error);
    } finally {
      setLoading(false);
    }
  };

  const actionMovies = movies.filter(m => m.category === 'action');
  const kidsMovies = movies.filter(m => m.category === 'kids');
  const allMovies = movies.filter(m => !['action', 'kids'].includes(m.category));

  return (
    <div className="App">
      <Navbar />
      <div style={{ paddingTop: '80px' }}>
        <h1 style={{ color: 'white', padding: '20px' }}>Movies</h1>
        {loading ? (
          <p style={{ color: 'white', textAlign: 'center' }}>Loading...</p>
        ) : (
          <>
            {actionMovies.length > 0 && <ContentRow title="Action Movies" contents={actionMovies} />}
            {kidsMovies.length > 0 && <ContentRow title="Kids Movies" contents={kidsMovies} />}
            {allMovies.length > 0 && <ContentRow title="All Movies" contents={allMovies} />}
          </>
        )}
      </div>
    </div>
  );
};

export default Movies;
