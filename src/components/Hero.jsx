import { FaPlay, FaInfoCircle } from 'react-icons/fa';
import { featuredMovie } from '../data/movies';
import './Hero.css';

function Hero({ onInfoClick }) {
  return (
    <div className="hero" style={{ backgroundImage: `url(${featuredMovie.backdrop})` }}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <h1 className="hero-title">{featuredMovie.title}</h1>
        <p className="hero-description">{featuredMovie.description}</p>
        <div className="hero-buttons">
          <button className="btn btn-play">
            <FaPlay /> Play
          </button>
          <button className="btn btn-info" onClick={() => onInfoClick(featuredMovie)}>
            <FaInfoCircle /> More Info
          </button>
        </div>
      </div>
      <div className="hero-fade" />
    </div>
  );
}

export default Hero;
