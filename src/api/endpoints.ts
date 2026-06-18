export const TMDB_ENDPOINTS = {
  popular: '/movie/popular',
  search: '/search/movie',
  detail: (id: number) => `/movie/${id}`,
} as const;

export const RICK_AND_MORTY_ENDPOINTS = {
  characters: 'https://rickandmortyapi.com/api/character',
} as const;
