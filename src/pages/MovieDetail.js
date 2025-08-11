import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { movies } from '../data/movies';
import './MovieDetail.css';

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const movie = movies.find(m => m.id === parseInt(id));

  if (!movie) {
    return (
      <div className="movie-detail-error">
        <h2>Film non trouvé</h2>
        <button onClick={() => navigate('/')} className="back-button">
          Retour à l'accueil
        </button>
      </div>
    );
  }

  return (
    <div className="movie-detail">
      <div className="movie-detail-header">
        <button onClick={() => navigate('/')} className="back-button">
          ← Retour à l'accueil
        </button>
      </div>
      
      <div className="movie-detail-content">
        <div className="movie-detail-left">
          <div className="movie-poster">
            <img src={movie.image} alt={movie.title} />
          </div>
          <div className="movie-info-detail">
            <h1 className="movie-title-detail">{movie.title}</h1>
            <div className="movie-meta-detail">
              <span className="movie-year-detail">{movie.year}</span>
              <span className="movie-genre-detail">{movie.genre}</span>
              <span className="movie-rating-detail">
                <span className="rating-star-detail">★</span>
                {movie.rating}
              </span>
            </div>
            <p className="movie-director-detail">
              <strong>Réalisé par:</strong> {movie.director}
            </p>
          </div>
        </div>
        
        <div className="movie-detail-right">
          <div className="movie-description">
            <h2>Synopsis</h2>
            <p>{movie.description}</p>
          </div>
          
          <div className="movie-trailer">
            <h2>Bande-annonce</h2>
            <div className="trailer-container">
              <iframe
                src={movie.trailer}
                title={`Trailer de ${movie.title}`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
