import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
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
  return (
    <div className="App">
      <Navbar />
      <Slider />
      <ContentRow title="Trending Now" contents={trendingMovies} />
      <ContentRow title="Popular on Hotstar" contents={popularMovies} />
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
