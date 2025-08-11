import React from 'react';
import MovieCard from '../components/MovieCard';
import { movies } from '../data/movies';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      <div className="home-header">
        <h1>🎬 Cinéma Collection</h1>
        <p>Découvrez notre sélection de films exceptionnels</p>
      </div>
      <div className="movies-grid">
        {movies.map(movie => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Home;
