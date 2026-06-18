import { useMemo, useState } from 'react';
import { CharacterWarmup } from './components/CharacterWarmup';
import { EmptyState } from './components/EmptyState';
import { ErrorBanner } from './components/ErrorBanner';
import { InfiniteMovieList } from './components/InfiniteMovieList';
import { MovieModal } from './components/MovieModal';
import { MovieCard } from './components/MovieCard';
import { SkeletonCard } from './components/SkeletonCard';
import { useDebounce } from './hooks/useDebounce';
import { useFavorites } from './hooks/useFavorites';
import { useFetchMovies } from './hooks/useFetchMovies';

function App() {
  const [page, setPage] = useState(1);
  const [query, setQuery] = useState('');
  const [selectedMovieId, setSelectedMovieId] = useState<number | null>(null);
  const [useInfiniteScroll, setUseInfiniteScroll] = useState(false);
  const debouncedQuery = useDebounce(query, 300);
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
      return `Wyniki dla: "${debouncedQuery}"`;
    }

    return 'Popularne filmy';
  }, [debouncedQuery, isSearching]);

  const handleQueryChange = (value: string) => {
    setQuery(value);
    setPage(1);
  };

  return (
    <>
      <div className="page-shell">
        <header className="hero">
          <div>
            <p className="eyebrow">ZIU LAB 9</p>
            <h1>Movie Browser z React Query i REST API</h1>
            <p className="hero-copy">
              Aplikacja realizuje pobieranie danych z TMDB, debounced search,
              lazy-loaded szczegoly filmu, persystencje ulubionych i mockowanie
              odpowiedzi HTTP przez MSW.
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
          <div className="toolbar">
            <div>
              <h2>{resultLabel}</h2>
              <p>
                Wyszukiwanie odpala zapytania dopiero po 300 ms i od minimum 2
                znakow.
              </p>
            </div>

            <div className="toolbar-actions">
              <label className="search-box">
                <span>Szukaj filmu</span>
                <input
                  type="search"
                  value={query}
                  onChange={(event) => handleQueryChange(event.target.value)}
                  placeholder="np. Dune"
                />
              </label>

              <label className="toggle-row">
                <input
                  type="checkbox"
                  checked={useInfiniteScroll}
                  onChange={(event) => setUseInfiniteScroll(event.target.checked)}
                />
                <span>Bonus: infinite scroll</span>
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
                      : 'Wystapil nieznany blad.'
                  }
                  onRetry={() => void refetch()}
                />
              ) : null}

              {!isLoading && !isError && data?.results.length === 0 ? (
                <EmptyState
                  title="Brak wynikow"
                  description="Nie znaleziono filmow pasujacych do tego zapytania."
                />
              ) : null}

              {!isLoading && !isError && data?.results.length ? (
                <>
                  <div
                    className={`movie-grid ${
                      isPlaceholderData ? 'movie-grid-placeholder' : ''
                    }`}
                  >
                    {data.results.map((movie) => (
                      <MovieCard
                        key={movie.id}
                        movie={movie}
                        onOpenDetails={setSelectedMovieId}
                      />
                    ))}
                  </div>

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
                      Nastepna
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
      </div>

      <MovieModal
        movieId={selectedMovieId}
        onClose={() => setSelectedMovieId(null)}
      />
    </>
  );
}

export default App;
