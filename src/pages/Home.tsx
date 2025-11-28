import React from 'react';
import MovieGrid from '../components/MovieGrid';
import SearchBar from '../components/SearchBar';

const Home: React.FC = () => {
    return (
        <div className="home-container">
            <h1 className="title">Welcome to Movie Site</h1>
            <SearchBar />
            <MovieGrid />
        </div>
    );
};

export default Home;