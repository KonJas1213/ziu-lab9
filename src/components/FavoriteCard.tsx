import type { Movie } from '../hooks/useFetchMovies';

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w200';

interface FavoriteCardProps {
  movie: Movie;
}

export function FavoriteCard({ movie }: FavoriteCardProps) {
  return (
    <div className="favorite-card">
      <span className="favorite-drag-handle" aria-hidden="true">
        ⠿
      </span>
      <img
        src={
          movie.poster_path
            ? `${IMAGE_BASE_URL}${movie.poster_path}`
            : 'https://placehold.co/200x300/1f2937/f8fafc?text=Brak'
        }
        alt={movie.title}
      />
      <div>
        <h3>{movie.title}</h3>
        <p className="movie-meta">
          {movie.release_date?.slice(0, 4) || 'Brak daty'} • ⭐{' '}
          {movie.vote_average.toFixed(1)}
        </p>
      </div>
    </div>
  );
}
