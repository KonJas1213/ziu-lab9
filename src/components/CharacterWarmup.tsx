import { useState } from 'react';
import { useCharacters } from '../hooks/useCharacters';
import { ErrorBanner } from './ErrorBanner';
import { SkeletonCard } from './SkeletonCard';

export function CharacterWarmup() {
  const [page, setPage] = useState(1);
  const { data, isLoading, isError, error, refetch } = useCharacters(page);

  return (
    <section className="panel">
      <div className="toolbar">
        <div>
          <h2>Warm-up: Rick &amp; Morty API</h2>
          <p>Publiczne API bez klucza, z prostym przykladem paginacji.</p>
        </div>
        <div className="pagination compact">
          <button
            className="secondary-btn"
            onClick={() => setPage((current) => Math.max(1, current - 1))}
            disabled={page === 1}
          >
            Poprzednia
          </button>
          <span>Strona {page}</span>
          <button
            className="secondary-btn"
            onClick={() => setPage((current) => current + 1)}
            disabled={!data?.info.next}
          >
            Nastepna
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="character-grid">
          {Array.from({ length: 8 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </div>
      ) : null}

      {isError ? (
        <ErrorBanner
          message={error instanceof Error ? error.message : 'Wystapil nieznany blad.'}
          onRetry={() => void refetch()}
        />
      ) : null}

      {!isLoading && !isError ? (
        <div className="character-grid">
          {data?.results.map((character) => (
            <article key={character.id} className="character-card">
              <img src={character.image} alt={character.name} />
              <div>
                <h3>{character.name}</h3>
                <p>
                  {character.species} • {character.status}
                </p>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </section>
  );
}
