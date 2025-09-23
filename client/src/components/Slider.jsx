import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Slider.css';

const movies = [
  {
    title: 'Loki',
    description: 'Loki, the God of Mischief, embarks on a journey through time and alternate realities in this Marvel Studios series.',
    image: '/slider 1.PNG',
  },
  {
    title: 'Star Wars',
    description: 'An epic space opera franchise created by George Lucas.',
    image: '/slider 2.PNG',
  },
  {
    title: 'Marvel',
    description: 'Superhero films based on Marvel Comics characters.',
    image: '/slider 3.PNG',
  },
  {
    title: 'Pixar',
    description: 'Animated films produced by Pixar Animation Studios.',
    image: '/slider 4.PNG',
  },
  {
    title: 'Disney',
    description: 'Classic and modern Disney movies and shows.',
    image: '/slider 5.PNG',
  },
];

const Slider = () => {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent(prev => (prev === movies.length - 1 ? 0 : prev + 1));
    }, 5000); // Change slide every 5 seconds

    return () => clearInterval(interval);
  }, []);

  const nextSlide = () => {
    setCurrent(current === movies.length - 1 ? 0 : current + 1);
  };

  const prevSlide = () => {
    setCurrent(current === 0 ? movies.length - 1 : current - 1);
  };

  if (!Array.isArray(movies) || movies.length === 0) {
    return null;
  }

  return (
    <section className="slider">
      <button className="left-arrow" onClick={prevSlide}>‹</button>
      <button className="right-arrow" onClick={nextSlide}>›</button>
      {movies.map((movie, index) => (
        <div
          className={index === current ? 'slide active' : 'slide'}
          key={index}
        >
          {index === current && (
            <>
              <img
                src={movie.image}
                alt={movie.title}
                onClick={() => navigate(`/movie/${movie.title}`)}
                style={{ cursor: 'pointer' }}
              />
              <div className="slide-content">
                <h1 className="movie-title">{movie.title}</h1>
                <p className="movie-des">{movie.description}</p>
              </div>
            </>
          )}
        </div>
      ))}
    </section>
  );
};

export default Slider;
