import React from 'react';
import movies from '../data/movies';
import MovieCard from './MovieCard';

const MovieList = () => {
  return (
    <div>
      <h2>Liste des films</h2>
      {movies.map(movie => (
        <MovieCard key={movie.id} movie={movie} />
      ))}
    </div>
  );
};

export default MovieList;
