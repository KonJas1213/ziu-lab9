import { Reorder, useReducedMotion } from 'framer-motion';
import { FavoriteCard } from '../components/FavoriteCard';
import { EmptyState } from '../components/EmptyState';
import { useToast } from '../context/ToastContext';
import { useFavorites } from '../hooks/useFavorites';

export function FavoritesPage() {
  const { favorites, reorderFavorites } = useFavorites();
  const { addToast } = useToast();
  const shouldReduce = useReducedMotion();

  const handleReorder = (next: typeof favorites) => {
    reorderFavorites(next);
    if (!shouldReduce) {
      addToast('Kolejność ulubionych została zaktualizowana', 'info');
    }
  };

  return (
    <section className="panel">
      <div className="toolbar toolbar-movies">
        <h2 className="toolbar-title">Ulubione filmy</h2>
        <p className="toolbar-hint">Przeciągnij karty, aby zmienić kolejność.</p>
      </div>

      {favorites.length === 0 ? (
        <EmptyState
          title="Brak ulubionych"
          description="Dodaj filmy do ulubionych z listy popularnych."
        />
      ) : (
        <Reorder.Group
          axis="y"
          values={favorites}
          onReorder={handleReorder}
          className="favorites-list"
        >
          {favorites.map((movie) => (
            <Reorder.Item
              key={movie.id}
              value={movie}
              className="favorite-reorder-item"
              dragListener={!shouldReduce}
            >
              <FavoriteCard movie={movie} />
            </Reorder.Item>
          ))}
        </Reorder.Group>
      )}
    </section>
  );
}
