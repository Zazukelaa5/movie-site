import React, { useState } from 'react';

const SearchBar: React.FC<{ onSearch: (query: string) => void }> = ({ onSearch }) => {
    const [query, setQuery] = useState('');

    const handleSearch = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        onSearch(query);
    };

    return (
        <form onSubmit={handleSearch} className="flex items-center">
            <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search for movies..."
                className="p-2 border border-red-500 rounded-l-md focus:outline-none"
            />
            <button type="submit" className="bg-red-500 text-white p-2 rounded-r-md hover:bg-red-600">
                Search
            </button>
        </form>
    );
};

export default SearchBar;