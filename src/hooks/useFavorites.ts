import {
  createElement,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { Movie } from './useFetchMovies';

const STORAGE_KEY = 'movie-browser-favorites';

function loadFavorites(): Movie[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Movie[]) : [];
  } catch {
    return [];
  }
}

interface FavoritesContextValue {
  favorites: Movie[];
  isFavorite: (id: number) => boolean;
  toggleFavorite: (movie: Movie) => Promise<boolean>;
  reorderFavorites: (next: Movie[]) => void;
}

const FavoritesContext = createContext<FavoritesContextValue | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<Movie[]>(loadFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const favoriteIds = useMemo(
    () => new Set(favorites.map((favorite) => favorite.id)),
    [favorites],
  );

  const isFavorite = useCallback(
    (id: number) => favoriteIds.has(id),
    [favoriteIds],
  );

  const reorderFavorites = useCallback((next: Movie[]) => {
    setFavorites(next);
  }, []);

  const toggleFavorite = useCallback(async (movie: Movie) => {
    let added = false;

    setFavorites((current) => {
      if (current.some((item) => item.id === movie.id)) {
        added = false;
        return current.filter((item) => item.id !== movie.id);
      }

      added = true;
      return [...current, movie];
    });

    return added;
  }, []);

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite, reorderFavorites }),
    [favorites, isFavorite, toggleFavorite, reorderFavorites],
  );

  return createElement(FavoritesContext.Provider, { value }, children);
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error('useFavorites must be used inside FavoritesProvider');
  }

  return context;
}
