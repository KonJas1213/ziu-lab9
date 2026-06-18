import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  trackSearchAbandon,
  trackSearchSubmit,
} from '../analytics/track';
import { CharacterWarmup } from '../components/CharacterWarmup';
import { EmptyState } from '../components/EmptyState';
import { ErrorBanner } from '../components/ErrorBanner';
import { InfiniteMovieList } from '../components/InfiniteMovieList';
import { MovieList } from '../components/MovieList';
import { MovieModal } from '../components/MovieModal';
import { SkeletonCard } from '../components/SkeletonCard';
import { useDebounce } from '../hooks/useDebounce';
import { useFavorites } from '../hooks/useFavorites';
import { useFetchMovies } from '../hooks/useFetchMovies';

export function HomePage() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [useInfiniteScroll, setUseInfiniteScroll] = useState(false);
  const debouncedQuery = useDebounce(query, 300);
  const lastSubmittedQuery = useRef('');
  const { favorites } = useFavorites();
  const {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isPlaceholderData,
  } = useFetchMovies(page, debouncedQuery, !useInfiniteScroll);

  const currentPage = data?.page ?? page;
  const totalPages = data?.total_pages ?? 1;
  const isSearching = debouncedQuery.trim().length >= 2;

  const resultLabel = useMemo(() => {
    if (isSearching) {
      return `Wyniki dla: „${debouncedQuery}”`;
    }

    return 'Popularne filmy';
  }, [debouncedQuery, isSearching]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  useEffect(() => {
    const trimmed = debouncedQuery.trim();
    if (trimmed.length >= 2 && trimmed !== lastSubmittedQuery.current) {
      trackSearchSubmit(trimmed.length);
      lastSubmittedQuery.current = trimmed;
    }
  }, [debouncedQuery]);

  const handleSearchBlur = () => {
    const trimmed = query.trim();
    if (trimmed.length > 0 && trimmed.length < 2) {
      trackSearchAbandon(trimmed.length);
    }
  };

  return (
    <>
      <header className="hero">
        <div>
          <p className="eyebrow">ZIU LAB 9 + 10</p>
          <h1>Movie Browser z animacjami i micro-interactions</h1>
          <p className="hero-copy">
            React Query, REST API, Framer Motion — page transitions, stagger,
            drag &amp; drop ulubionych oraz toast notifications.
          </p>
        </div>
        <div className="hero-stats">
          <div className="stat-card">
            <span>Ulubione</span>
            <strong>{favorites.length}</strong>
          </div>
          <div className="stat-card">
            <span>Tryb</span>
            <strong>{useInfiniteScroll ? 'Infinite scroll' : 'Paginacja'}</strong>
          </div>
        </div>
      </header>

      <CharacterWarmup />

      <section className="panel">
        <div className="toolbar toolbar-movies">
          <h2 className="toolbar-title">{resultLabel}</h2>

          <div className="toolbar-controls">
            <label className="search-box">
              <input
                type="search"
                value={query}
                onChange={(event) => handleQueryChange(event.target.value)}
                onBlur={handleSearchBlur}
                placeholder="Szukaj filmu... (min. 2 znaki)"
                aria-label="Szukaj filmu"
              />
            </label>

            <label className="toggle-pill">
              <input
                type="checkbox"
                checked={useInfiniteScroll}
                onChange={(event) => setUseInfiniteScroll(event.target.checked)}
              />
              <span>Nieskończone przewijanie</span>
            </label>
          </div>
        </div>

        {!useInfiniteScroll ? (
          <>
            {isLoading ? (
              <div className="movie-grid">
                {Array.from({ length: 8 }).map((_, index) => (
                  <SkeletonCard key={index} />
                ))}
              </div>
            ) : null}

            {isError ? (
              <ErrorBanner
                message={
                  error instanceof Error
                    ? error.message
                    : 'Wystąpił nieznany błąd.'
                }
                onRetry={() => void refetch()}
              />
            ) : null}

            {!isLoading && !isError && data?.results.length === 0 ? (
              <EmptyState
                title="Brak wyników"
                description="Nie znaleziono filmów pasujących do tego zapytania."
              />
            ) : null}

            {!isLoading && !isError && data?.results.length ? (
              <>
                <MovieList
                  movies={data.results}
                  isPlaceholder={isPlaceholderData}
                  onOpenDetails={setSelectedMovieId}
                />

                <div className="pagination">
                  <button
                    className="secondary-btn"
                    onClick={() => setPage((current) => Math.max(1, current - 1))}
                    disabled={currentPage <= 1}
                  >
                    Poprzednia
                  </button>
                  <span>
                    Strona {currentPage} / {totalPages}
                  </span>
                  <button
                    className="secondary-btn"
                    onClick={() =>
                      setPage((current) => Math.min(totalPages, current + 1))
                    }
                    disabled={currentPage >= totalPages}
                  >
                    Następna
                  </button>
                </div>
              </>
            ) : null}
          </>
        ) : (
          <InfiniteMovieList
            query={debouncedQuery}
            onOpenDetails={setSelectedMovieId}
          />
        )}
      </section>

      <AnimatePresence>
        {selectedMovieId !== null ? (
          <MovieModal
            key={selectedMovieId}
            movieId={selectedMovieId}
            onClose={() => setSelectedMovieId(null)}
          />
        ) : null}
      </AnimatePresence>
    </>
  );
}
