import { FaTimes, FaPlay, FaPlus, FaThumbsUp } from 'react-icons/fa';
import './Modal.css';

function Modal({ movie, onClose }) {
  if (!movie) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>
        <div
          className="modal-backdrop"
          style={{ backgroundImage: `url(${movie.backdrop})` }}
        >
          <div className="modal-backdrop-overlay" />
          <div className="modal-backdrop-content">
            <h1 className="modal-title">{movie.title}</h1>
            <div className="modal-buttons">
              <button className="btn btn-play">
                <FaPlay /> Play
              </button>
              <button className="modal-action-btn">
                <FaPlus />
              </button>
              <button className="modal-action-btn">
                <FaThumbsUp />
              </button>
            </div>
          </div>
        </div>
        <div className="modal-info">
          <div className="modal-meta">
            <span className="match">98% Match</span>
            <span>{movie.year}</span>
            <span className="rating">{movie.rating}</span>
            <span>{movie.duration}</span>
          </div>
          <p className="modal-description">{movie.description}</p>
          <div className="modal-genres">
            <strong>Genres: </strong>
            {movie.genres.join(', ')}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;
