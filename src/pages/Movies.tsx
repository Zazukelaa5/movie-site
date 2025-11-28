import React from 'react';
import MovieGrid from '../components/MovieGrid';
import SearchBar from '../components/SearchBar';
import useMovies from '../hooks/useMovies';

const Movies: React.FC = () => {
    const { movies, loading, error } = useMovies();

    return (
        <div className="movies-page">
            <h1 className="text-red-600 text-3xl font-bold">Movies</h1>
            <SearchBar />
            {loading && <p>Loading...</p>}
            {error && <p className="text-red-600">{error}</p>}
            {!loading && !error && <MovieGrid movies={movies} />}
        </div>
    );
};

export default Movies;