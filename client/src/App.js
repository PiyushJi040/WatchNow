import './App.css';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Slider from './components/Slider';
import ContentRow from './components/ContentRow';
import Login from './components/Login';
import MovieDetail from './components/MovieDetail';
import TV from './components/TV';
import Movies from './components/Movies';
import Sports from './components/Sports';
import Premium from './components/Premium';
import Subscription from './components/Subscription';
import { contentAPI } from './services/api';

const trendingMovies = [
  { title: 'Movie 1', image: '/poster 1.png' },
  { title: 'Movie 2', image: '/poster 2.png' },
  { title: 'Movie 3', image: '/poster 3.png' },
  { title: 'Movie 4', image: '/poster 4.png' },
  { title: 'Movie 5', image: '/poster 5.png' },
  { title: 'Movie 6', image: '/poster 6.png' },
];

const popularMovies = [
  { title: 'Movie 7', image: '/poster 7.png' },
  { title: 'Movie 8', image: '/poster 8.png' },
  { title: 'Movie 9', image: '/poster 9.png' },
  { title: 'Movie 10', image: '/poster 10.png' },
  { title: 'Movie 11', image: '/poster 11.png' },
  { title: 'Movie 12', image: '/poster 12.png' },
];

function Home() {
  const location = useLocation();
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(false);
  const searchResults = location.state?.searchResults;
  const searchQuery = location.state?.query;

  useEffect(() => {
    if (!searchResults) {
      fetchContent();
    }
  }, [searchResults]);

  const fetchContent = async () => {
    setLoading(true);
    try {
      const response = await contentAPI.getAll();
      setContent(response.data);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      setLoading(false);
    }
  };

  const displayContent = searchResults || content;
  const movies = displayContent.filter(c => c.type === 'movie');
  const tvShows = displayContent.filter(c => c.type === 'tv-show');

  return (
    <div className="App">
      <Navbar />
      <Slider />
      {searchQuery && <h2 style={{ color: 'white', padding: '20px' }}>Search Results for "{searchQuery}"</h2>}
      {loading ? (
        <p style={{ color: 'white', textAlign: 'center' }}>Loading...</p>
      ) : (
        <>
          {displayContent.length > 0 ? (
            <>
              {movies.length > 0 && <ContentRow title="Movies" contents={movies} />}
              {tvShows.length > 0 && <ContentRow title="TV Shows" contents={tvShows} />}
            </>
          ) : (
            <>
              <ContentRow title="Trending Now" contents={trendingMovies} />
              <ContentRow title="Popular on Hotstar" contents={popularMovies} />
            </>
          )}
        </>
      )}
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Home />} />
        <Route path="/movie/:title" element={<MovieDetail />} />
        <Route path="/tv" element={<TV />} />
        <Route path="/movies" element={<Movies />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/premium" element={<Premium />} />
        <Route path="/subscription" element={<Subscription />} />
      </Routes>
    </Router>
  );
}

export default App;
