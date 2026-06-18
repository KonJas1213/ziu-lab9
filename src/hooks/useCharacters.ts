import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { RICK_AND_MORTY_ENDPOINTS } from '../api/endpoints';
import { QUERY_KEYS } from '../constants/queryKeys';

export interface Character {
  id: number;
  name: string;
  status: 'Alive' | 'Dead' | 'unknown';
  species: string;
  image: string;
}

interface CharactersResponse {
  info: { count: number; pages: number; next: string | null };
  results: Character[];
}

export function useCharacters(page = 1, name = '') {
  return useQuery({
    queryKey: QUERY_KEYS.characters.page(page, name),
    queryFn: async () => {
      const params = new URLSearchParams({ page: String(page) });
      if (name.trim()) {
        params.set('name', name.trim());
      }

      const { data } = await axios.get<CharactersResponse>(
        `${RICK_AND_MORTY_ENDPOINTS.characters}?${params.toString()}`,
      );

      return data;
    },
    placeholderData: (previousData) => previousData,
  });
}
