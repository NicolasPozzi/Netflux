import { FaPlay, FaPlus, FaThumbsUp, FaChevronDown } from 'react-icons/fa';
import './MovieCard.css';

function MovieCard({ movie, onInfoClick }) {
  return (
    <div className="movie-card">
      <img src={movie.image} alt={movie.title} className="movie-poster" />
      <div className="movie-card-overlay">
        <div className="movie-card-buttons">
          <button className="card-btn play">
            <FaPlay />
          </button>
          <button className="card-btn">
            <FaPlus />
          </button>
          <button className="card-btn">
            <FaThumbsUp />
          </button>
          <button className="card-btn info" onClick={() => onInfoClick(movie)}>
            <FaChevronDown />
          </button>
        </div>
        <div className="movie-card-info">
          <span className="match">98% Match</span>
          <span className="rating">{movie.rating}</span>
          <span className="duration">{movie.duration}</span>
        </div>
        <div className="movie-card-genres">
          {movie.genres.slice(0, 3).join(' • ')}
        </div>
      </div>
    </div>
  );
}

export default MovieCard;
