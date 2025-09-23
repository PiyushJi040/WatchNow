import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ContentRow.css';

const ContentRow = ({ title, contents }) => {
  const navigate = useNavigate();

  return (
    <div className="content-row">
      <h2>{title}</h2>
      <div className="content-posters">
        {contents.map((content, index) => (
          <img
            key={index}
            className="content-poster"
            src={content.image}
            alt={content.title}
            title={content.title}
            onClick={() => navigate(`/movie/${content.title}`)}
            style={{ cursor: 'pointer' }}
          />
        ))}
      </div>
    </div>
  );
};

export default ContentRow;
