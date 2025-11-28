import React from 'react';
import { useParams } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';

const MovieDetails = () => {
    const { id } = useParams();
    const { movie, loading, error } = useMovies(id);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error fetching movie details.</div>;

    return (
        <div className="movie-details">
            <h1>{movie.title}</h1>
            <img src={movie.poster} alt={movie.title} />
            <p>{movie.description}</p>
            <p>Rating: {movie.rating}</p>
            <p>Release Date: {movie.releaseDate}</p>
        </div>
    );
};

export default MovieDetails;