import { useQuery } from '@tanstack/react-query';
import { TMDB_ENDPOINTS } from '../api/endpoints';
import { tmdbClient } from '../api/tmdbClient';
import { QUERY_KEYS } from '../constants/queryKeys';

export interface MovieDetails {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  release_date: string;
  vote_average: number;
  runtime: number;
  genres: Array<{ id: number; name: string }>;
  backdrop_path: string | null;
}

export function useMovieDetails(id: number | null) {
  return useQuery({
    queryKey: QUERY_KEYS.movies.detail(id ?? 0),
    queryFn: async () => {
      const { data } = await tmdbClient.get<MovieDetails>(
        TMDB_ENDPOINTS.detail(id ?? 0),
      );
      return data;
    },
    enabled: id !== null,
  });
}
