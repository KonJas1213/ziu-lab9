import { ANALYTICS_EVENTS } from './events';
import { trackEvent } from './plausible';

/** CTA — klik „Szczegóły” / plakat. Zbieramy tylko lokalizację w UI (RODO: minimalizacja). */
export function trackCtaClick(location: 'movie_card' | 'hero') {
  trackEvent(ANALYTICS_EVENTS.CTA_CLICK, { location });
}

/**
 * Porzucenie formularza wyszukiwania — użytkownik zaczął pisać, ale nie wysłał
 * (mniej niż 2 znaki). Nie zapisujemy treści zapytania — tylko długość.
 */
export function trackSearchAbandon(queryLength: number) {
  trackEvent(ANALYTICS_EVENTS.SEARCH_ABANDON, { queryLength });
}

/** Submit wyszukiwania — zapytanie spełniło warunek min. 2 znaki po debounce. */
export function trackSearchSubmit(queryLength: number) {
  trackEvent(ANALYTICS_EVENTS.SEARCH_SUBMIT, { queryLength });
}

/** Konwersja — dodanie do ulubionych. Tylko ID filmu z TMDB (dane publiczne API). */
export function trackFavoriteSubmit(movieId: number) {
  trackEvent(ANALYTICS_EVENTS.FAVORITE_SUBMIT, { movieId });
}
