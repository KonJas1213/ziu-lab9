import axios from 'axios';

const baseURL =
  import.meta.env.VITE_TMDB_BASE_URL ?? 'https://api.themoviedb.org/3';

export const tmdbClient = axios.create({
  baseURL,
  params: {
    api_key: import.meta.env.VITE_TMDB_API_KEY,
    language: 'pl-PL',
  },
});

tmdbClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.status_message ??
      error.message ??
      'Nie udało się pobrać danych z API.';

    return Promise.reject(new Error(message));
  },
);
