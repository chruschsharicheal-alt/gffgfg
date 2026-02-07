import React, { useState, useEffect } from 'react';

const App = () => {
    const [movies, setMovies] = useState([]);
    const [query, setQuery] = useState('');

    const fetchMovies = async () => {
        if (query) {
            const response = await fetch(`https://api.example.com/movies?search=${query}`);
            const data = await response.json();
            setMovies(data.results);
        }
    };

    useEffect(() => {
        fetchMovies();
    }, [query]);

    return (
        <div>
            <h1>Movie Database</h1>
            <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search for a movie..." />
            <ul>
                {movies.map(movie => (
                    <li key={movie.id}>{movie.title}</li>
                ))}
            </ul>
        </div>
    );
};

export default App;