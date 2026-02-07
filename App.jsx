import React, { useState } from 'react';
import './App.css';

const COMPLETE_MOVIE_DATA = [
    { id: 1, title: 'Movie 1', year: 2026, description: 'Description for Movie 1' },
    { id: 2, title: 'Movie 2', year: 2026, description: 'Description for Movie 2' },
    // Add more movie objects as needed...
];

const App = () => {
    const [filter, setFilter] = useState('');
    const [gridView, setGridView] = useState(true);

    const filteredMovies = COMPLETE_MOVIE_DATA.filter(movie =>
        movie.title.toLowerCase().includes(filter.toLowerCase())
    );

    const toggleView = () => {
        setGridView(!gridView);
    };

    return (
        <div className='app'>
            <header>
                <h1 className='title'>Movie Database</h1>
                <input
                    type='text'
                    placeholder='Filter movies...'
                    value={filter}
                    onChange={e => setFilter(e.target.value)}
                    className='filter-input'
                />
                <button onClick={toggleView} className='view-toggle'>Toggle View</button>
            </header>
            <main className={gridView ? 'grid-view' : 'list-view'}>
                {filteredMovies.map(movie => (
                    <div key={movie.id} className='movie-card'>
                        <h2>{movie.title} ({movie.year})</h2>
                        <p>{movie.description}</p>
                    </div>
                ))}
            </main>
        </div>
    );
};

export default App;