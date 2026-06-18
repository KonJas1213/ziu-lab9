import { useCallback, useState } from 'react';
import {
  trackCtaClick,
  trackFavoriteSubmit,
} from '../analytics/track';
import { useToast } from '../context/ToastContext';
import { useFavorites } from '../hooks/useFavorites';
import type { Movie } from '../hooks/useFetchMovies';
import './MovieCard.css';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

interface MovieCardProps {
  movie: Movie;
  onOpenDetails: (movieId: number) => void;
}

export function MovieCard({ movie, onOpenDetails }: MovieCardProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const { addToast } = useToast();
  const [optimisticFavorite, setOptimisticFavorite] = useState<boolean | null>(
    null,
  );

  const displayedFavorite = optimisticFavorite ?? isFavorite(movie.id);

  const handleOpenDetails = useCallback(() => {
    trackCtaClick('movie_card');
    onOpenDetails(movie.id);
  }, [movie.id, onOpenDetails]);

  const handleToggleFavorite = useCallback(async () => {
    setOptimisticFavorite(!displayedFavorite);

    try {
      const added = await toggleFavorite(movie);
      if (added) {
        trackFavoriteSubmit(movie.id);
      }
      addToast(
        added
          ? `Dodano „${movie.title}” do ulubionych`
          : `Usunięto „${movie.title}” z ulubionych`,
        added ? 'success' : 'info',
      );
    } finally {
      setOptimisticFavorite(null);
    }
  }, [addToast, displayedFavorite, movie, toggleFavorite]);

  return (
    <article className="movie-card card">
      <button
        className="poster-btn"
        onClick={handleOpenDetails}
        aria-label={`Pokaż szczegóły filmu ${movie.title}`}
      >
        <img
          className="movie-poster"
          src={
            movie.poster_path
              ? `${IMAGE_BASE_URL}${movie.poster_path}`
              : 'https://placehold.co/500x750/1f2937/f8fafc?text=Brak+plakatu'
          }
          alt={movie.title}
        />
      </button>

      <div className="movie-card-body">
        <div>
          <h3>{movie.title}</h3>
          <p className="movie-meta">
            {movie.release_date?.slice(0, 4) || 'Brak daty'} • ⭐{' '}
            {movie.vote_average.toFixed(1)}
          </p>
        </div>

        <div className="movie-card-actions">
          <button className="secondary-btn" onClick={handleOpenDetails}>
            Szczegóły
          </button>
          <button
            className={`fav-btn ${displayedFavorite ? 'active' : ''}`}
            onClick={handleToggleFavorite}
            aria-label={
              displayedFavorite
                ? 'Usuń film z ulubionych'
                : 'Dodaj film do ulubionych'
            }
          >
            {displayedFavorite ? '❤️' : '🤍'}
          </button>
        </div>
      </div>
    </article>
  );
}
