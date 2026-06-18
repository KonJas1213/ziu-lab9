import { useEffect, useRef } from 'react';
import { useInfiniteMovies } from '../hooks/useInfiniteMovies';
import { EmptyState } from './EmptyState';
import { ErrorBanner } from './ErrorBanner';
import { MovieCard } from './MovieCard';
import { SkeletonCard } from './SkeletonCard';

interface InfiniteMovieListProps {
  query: string;
  onOpenDetails: (movieId: number) => void;
}

export function InfiniteMovieList({
  query,
  onOpenDetails,
}: InfiniteMovieListProps) {
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteMovies(query);
  const sentinelRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && hasNextPage && !isFetchingNextPage) {
          void fetchNextPage();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(sentinel);

    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage, isFetchingNextPage]);

  const movies = data?.pages.flatMap((page) => page.results) ?? [];

  if (isLoading) {
    return (
      <div className="movie-grid">
        {Array.from({ length: 8 }).map((_, index) => (
          <SkeletonCard key={index} />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <ErrorBanner
        message={error instanceof Error ? error.message : 'Wystąpił nieznany błąd.'}
        onRetry={() => void refetch()}
      />
    );
  }

  if (!movies.length) {
    return (
      <EmptyState
        title="Brak wynikow"
        description="Infinite scroll nie znalazl filmow dla tego zapytania."
      />
    );
  }

  return (
    <>
      <div className="movie-grid">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} onOpenDetails={onOpenDetails} />
        ))}
        {isFetchingNextPage
          ? Array.from({ length: 4 }).map((_, index) => (
              <SkeletonCard key={`next-${index}`} />
            ))
          : null}
      </div>
      <div ref={sentinelRef} className="sentinel" />
    </>
  );
}
