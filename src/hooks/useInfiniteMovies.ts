import { useInfiniteQuery } from '@tanstack/react-query';
import { TMDB_ENDPOINTS } from '../api/endpoints';
import { tmdbClient } from '../api/tmdbClient';
import { QUERY_KEYS } from '../constants/queryKeys';
import type { MoviesResponse } from './useFetchMovies';

export function useInfiniteMovies(query = '') {
  const trimmedQuery = query.trim();
  const isSearch = trimmedQuery.length > 0;

  return useInfiniteQuery({
    queryKey: QUERY_KEYS.movies.infinite(trimmedQuery),
    queryFn: async ({ pageParam = 1 }) => {
      const endpoint = isSearch
        ? TMDB_ENDPOINTS.search
        : TMDB_ENDPOINTS.popular;
      const params: Record<string, string | number> = { page: pageParam };

      if (isSearch) {
        params.query = trimmedQuery;
      }

      const { data } = await tmdbClient.get<MoviesResponse>(endpoint, { params });
      return data;
    },
    initialPageParam: 1,
    getNextPageParam: (lastPage) =>
      lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined,
    enabled: !isSearch || trimmedQuery.length >= 2,
  });
}
