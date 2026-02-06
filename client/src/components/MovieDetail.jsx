import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { contentAPI } from '../services/api';
import VideoPlayer from './VideoPlayer';
import Navbar from './Navbar';
import './MovieDetail.css';

const MovieDetail = () => {
  const { title } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [content, setContent] = useState(location.state?.content || null);
  const [loading, setLoading] = useState(!content);
  const [showPlayer, setShowPlayer] = useState(false);
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  useEffect(() => {
    if (!content) {
      fetchContent();
    }
  }, [title]);

  const fetchContent = async () => {
    try {
      const response = await contentAPI.getAll({ search: title });
      if (response.data.length > 0) {
        setContent(response.data[0]);
      }
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWatchNow = () => {
    setShowPlayer(true);
    if (content?._id) {
      contentAPI.incrementView(content._id).catch(err => console.error(err));
    }
  };

  const handleAddToWatchlist = async () => {
    if (!content?._id) return;
    try {
      if (isInWatchlist) {
        await contentAPI.removeFromWatchlist(content._id);
        setIsInWatchlist(false);
        alert('Removed from watchlist');
      } else {
        await contentAPI.addToWatchlist(content._id);
        setIsInWatchlist(true);
        alert('Added to watchlist');
      }
    } catch (error) {
      alert('Please login to manage watchlist');
    }
  };

  if (loading) {
    return (
      <div className="App">
        <Navbar />
        <div style={{ color: 'white', textAlign: 'center', paddingTop: '100px' }}>Loading...</div>
      </div>
    );
  }

  if (!content) {
    return (
      <div className="App">
        <Navbar />
        <div className="movie-detail-container">
          <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
          <h1 style={{ color: 'white' }}>Content not found</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="App">
      <Navbar />
      <div className="movie-detail-container">
        <button className="back-button" onClick={() => navigate(-1)}>← Back</button>
        
        <div className="detail-content">
          <div className="detail-poster">
            <img src={content.posterUrl || content.image} alt={content.title} />
          </div>
          
          <div className="detail-info">
            <h1>{content.title}</h1>
            <div className="meta-info">
              <span className="rating">⭐ {content.rating || 'N/A'}</span>
              <span className="year">{content.releaseYear}</span>
              <span className="duration">{content.duration} min</span>
              {content.isPremium && <span className="premium-badge">Premium</span>}
            </div>
            <p className="description">{content.description}</p>
            
            <div className="action-buttons">
              <button className="watch-btn" onClick={handleWatchNow}>
                ▶ Watch Now
              </button>
              <button className="watchlist-btn" onClick={handleAddToWatchlist}>
                {isInWatchlist ? '✓ In Watchlist' : '+ Add to Watchlist'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {showPlayer && (
        <VideoPlayer
          videoUrl={content.videoUrl}
          title={content.title}
          onClose={() => setShowPlayer(false)}
        />
      )}
    </div>
  );
};

export default MovieDetail;
