import { motion, useReducedMotion } from 'framer-motion';
import {
  modalBackdropVariants,
  modalCardVariants,
  pageVariantsReduced,
} from '../constants/animations';
import { useMovieDetails } from '../hooks/useMovieDetails';
import { ErrorBanner } from './ErrorBanner';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/original';

interface MovieModalProps {
  movieId: number;
  onClose: () => void;
}

export function MovieModal({ movieId, onClose }: MovieModalProps) {
  const { data, isLoading, isError, error, refetch } = useMovieDetails(movieId);
  const shouldReduce = useReducedMotion();
  const cardVariants = shouldReduce ? pageVariantsReduced : modalCardVariants;

  return (
    <motion.div
      className="modal-backdrop"
      onClick={onClose}
      role="presentation"
      variants={modalBackdropVariants}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <motion.div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby="movie-modal-title"
        onClick={(event) => event.stopPropagation()}
        variants={cardVariants}
        initial="initial"
        animate="animate"
        exit="exit"
      >
        <button
          className="icon-btn modal-close"
          onClick={onClose}
          aria-label="Zamknij modal"
        >
          ✕
        </button>

        {isLoading ? <p className="modal-loading">Ładowanie szczegółów filmu...</p> : null}

        {isError ? (
          <ErrorBanner
            message={
              error instanceof Error ? error.message : 'Wystąpił nieznany błąd.'
            }
            onRetry={() => void refetch()}
          />
        ) : null}

        {data ? (
          <div className="modal-content">
            <img
              className="modal-poster"
              src={
                data.backdrop_path
                  ? `${IMAGE_BASE_URL}${data.backdrop_path}`
                  : 'https://placehold.co/900x506/111827/f8fafc?text=Brak+t%C5%82a'
              }
              alt={data.title}
            />
            <div className="modal-copy">
              <h2 id="movie-modal-title">{data.title}</h2>
              <p className="movie-meta">
                {data.release_date || 'Brak daty'} • {data.runtime} min • ⭐{' '}
                {data.vote_average.toFixed(1)}
              </p>
              <p>{data.overview || 'Brak opisu filmu.'}</p>
              <div className="genre-list">
                {data.genres.map((genre) => (
                  <span key={genre.id} className="genre-pill">
                    {genre.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </motion.div>
    </motion.div>
  );
}
