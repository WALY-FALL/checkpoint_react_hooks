import React from 'react';
import './App.css';

// ici, on attend les props (title, posterUrl, description, rating)
const MovieCard = ({ title, posterUrl, description, rating, year }) => {
  return (
    <div className='container'>
      <div className='container-image'>
        <img className='image' src={posterUrl} alt={title} />
        <button className='btn'>▶</button>
      </div>

      <div className='title'><br />
        <p><strong>{title}</strong></p>
        <p><strong>{description}</strong></p>
      </div><br />

      <div className='rating'>
        <span className='span-rating'>{rating}</span>
        <span>{year}</span>
      </div>
    </div>
  );
};

export default MovieCard;
