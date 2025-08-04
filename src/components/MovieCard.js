import React from 'react';
import { Link } from 'react-router-dom';

const MovieCard = ({ movie }) => {
  return (
    <div style={{border: '1px solid black', margin: 10, padding: 10}}>
      <h3>{movie.title}</h3>
      <Link to={`/movie/${movie.id}`}>Voir détails</Link>
    </div>
  );
};

export default MovieCard;
