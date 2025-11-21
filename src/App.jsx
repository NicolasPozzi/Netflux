import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MovieRow from './components/MovieRow';
import Modal from './components/Modal';
import { movies } from './data/movies';
import './App.css';

function App() {
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  const handleInfoClick = (movie) => {
    setSelectedMovie(movie);
  };

  const handleCloseModal = () => {
    setSelectedMovie(null);
  };

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`app ${darkMode ? 'dark' : 'light'}`}>
      <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
      <Hero onInfoClick={handleInfoClick} />
      <div className="main-content">
        <MovieRow
          title="Trending Now"
          movies={movies.trending}
          onInfoClick={handleInfoClick}
        />
        <MovieRow
          title="Popular on Netflux"
          movies={movies.popular}
          onInfoClick={handleInfoClick}
        />
        <MovieRow
          title="Action & Adventure"
          movies={movies.action}
          onInfoClick={handleInfoClick}
        />
        <MovieRow
          title="Comedies"
          movies={movies.comedy}
          onInfoClick={handleInfoClick}
        />
      </div>
      {selectedMovie && (
        <Modal movie={selectedMovie} onClose={handleCloseModal} />
      )}
    </div>
  );
}

export default App;
