import React from 'react';
import { useNavigate } from 'react-router-dom';
import './ContentRow.css';

const ContentRow = ({ title, contents }) => {
  const navigate = useNavigate();

  const handleClick = (content) => {
    navigate(`/movie/${content.title}`, { state: { content } });
  };

  return (
    <div className="content-row">
      <h2>{title}</h2>
      <div className="content-posters">
        {contents.map((content, index) => (
          <img
            key={index}
            className="content-poster"
            src={content.posterUrl || content.image}
            alt={content.title}
            title={content.title}
            onClick={() => handleClick(content)}
            style={{ cursor: 'pointer' }}
          />
        ))}
      </div>
    </div>
  );
};

export default ContentRow;
