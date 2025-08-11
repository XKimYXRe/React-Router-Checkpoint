import React from 'react';
import { useNavigate } from 'react-router-dom';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate(`/movie/${movie.id}`);
  };

  return (
    <div className="movie-card" onClick={handleClick}>
      <div className="movie-image">
        <img src={movie.image} alt={movie.title} />
        <div className="movie-overlay">
          <span className="view-details">Voir les détails</span>
        </div>
      </div>
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <div className="movie-meta">
          <span className="movie-year">{movie.year}</span>
          <span className="movie-genre">{movie.genre}</span>
        </div>
        <div className="movie-rating">
          <span className="rating-star">★</span>
          <span className="rating-value">{movie.rating}</span>
        </div>
        <p className="movie-director">Réalisé par {movie.director}</p>
      </div>
    </div>
  );
};

export default MovieCard;
