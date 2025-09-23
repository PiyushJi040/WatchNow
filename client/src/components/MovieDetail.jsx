import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './MovieDetail.css';

const movies = {
  'Loki': {
    description: 'Loki, the God of Mischief, embarks on a journey through time and alternate realities in this Marvel Studios series.',
    embedUrl: 'https://www.youtube.com/embed/UAO2urG23S4',
  },
  'Star Wars': {
    description: 'An epic space opera franchise created by George Lucas.',
    embedUrl: 'https://www.youtube.com/embed/8Qn_spdM5Zg',
  },
  'Marvel': {
    description: 'Superhero films based on Marvel Comics characters.',
    embedUrl: 'https://www.youtube.com/embed/d96cjJhvlMA',
  },
  'Pixar': {
    description: 'Animated films produced by Pixar Animation Studios.',
    embedUrl: 'https://www.youtube.com/embed/wbmz8xZ5q6k',
  },
  'Disney': {
    description: 'Classic and modern Disney movies and shows.',
    embedUrl: 'https://www.youtube.com/embed/1Hf6v6v6v6v',
  },
  'Movie 1': {
    description: 'An exciting movie featuring adventure and action.',
    embedUrl: 'https://www.youtube.com/embed/UAO2urG23S4',
  },
  'Movie 2': {
    description: 'A thrilling story that will keep you on the edge of your seat.',
    embedUrl: 'https://www.youtube.com/embed/8Qn_spdM5Zg',
  },
  'Movie 3': {
    description: 'An epic tale of courage and determination.',
    embedUrl: 'https://www.youtube.com/embed/d96cjJhvlMA',
  },
  'Movie 4': {
    description: 'A heartwarming story for the whole family.',
    embedUrl: 'https://www.youtube.com/embed/wbmz8xZ5q6k',
  },
  'Movie 5': {
    description: 'An unforgettable cinematic experience.',
    embedUrl: 'https://www.youtube.com/embed/1Hf6v6v6v6v',
  },
  'Movie 6': {
    description: 'A masterpiece of storytelling and visuals.',
    embedUrl: 'https://www.youtube.com/embed/UAO2urG23S4',
  },
  'Movie 7': {
    description: 'An exciting blockbuster hit.',
    embedUrl: 'https://www.youtube.com/embed/8Qn_spdM5Zg',
  },
  'Movie 8': {
    description: 'A critically acclaimed film.',
    embedUrl: 'https://www.youtube.com/embed/d96cjJhvlMA',
  },
  'Movie 9': {
    description: 'A fan favorite with amazing performances.',
    embedUrl: 'https://www.youtube.com/embed/wbmz8xZ5q6k',
  },
  'Movie 10': {
    description: 'A must-watch for all movie enthusiasts.',
    embedUrl: 'https://www.youtube.com/embed/1Hf6v6v6v6v',
  },
  'Movie 11': {
    description: 'An award-winning cinematic achievement.',
    embedUrl: 'https://www.youtube.com/embed/UAO2urG23S4',
  },
  'Movie 12': {
    description: 'A spectacular visual experience.',
    embedUrl: 'https://www.youtube.com/embed/8Qn_spdM5Zg',
  },
};

function MovieDetail() {
  const { title } = useParams();
  const navigate = useNavigate();

  const movie = movies[title];

  if (!movie) {
    return <div>Movie not found</div>;
  }

  return (
    <div className="movie-detail-container">
      <button className="back-button" onClick={() => navigate(-1)}>Back</button>
      <h1>{title}</h1>
      <p>{movie.description}</p>
      <div className="video-container">
        <iframe
          title={title}
          src={movie.embedUrl}
          frameBorder="0"
          allow="autoplay; fullscreen"
          allowFullScreen
          width="800"
          height="450"
        ></iframe>
      </div>
    </div>
  );
}

export default MovieDetail;
