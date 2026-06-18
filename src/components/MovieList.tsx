import { motion, useReducedMotion } from 'framer-motion';
import {
  listContainerVariants,
  listItemVariants,
  listItemVariantsReduced,
} from '../constants/animations';
import type { Movie } from '../hooks/useFetchMovies';
import { MovieCard } from './MovieCard';

interface MovieListProps {
  movies: Movie[];
  isPlaceholder?: boolean;
  onOpenDetails: (movieId: number) => void;
}

export function MovieList({
  movies,
  isPlaceholder = false,
  onOpenDetails,
}: MovieListProps) {
  const shouldReduce = useReducedMotion();
  const itemVariants = shouldReduce ? listItemVariantsReduced : listItemVariants;

  return (
    <motion.div
      className={`movie-grid ${isPlaceholder ? 'movie-grid-placeholder' : ''}`}
      variants={listContainerVariants}
      initial="hidden"
      animate="visible"
    >
      {movies.map((movie) => (
        <motion.div key={movie.id} variants={itemVariants}>
          <MovieCard movie={movie} onOpenDetails={onOpenDetails} />
        </motion.div>
      ))}
    </motion.div>
  );
}
