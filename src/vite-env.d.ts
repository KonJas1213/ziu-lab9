/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_TMDB_API_KEY: string;
  readonly VITE_TMDB_BASE_URL: string;
  readonly VITE_ENABLE_MSW: string;
  readonly VITE_ENABLE_ANALYTICS: string;
  readonly VITE_PLAUSIBLE_DOMAIN: string;
}
