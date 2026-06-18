/**
 * Zdarzenia analityczne — LAB 12 (Zadanie A)
 *
 * Zasada minimalizacji RODO (art. 5): zbieramy wyłącznie metadane interakcji
 * (typ akcji, lokalizacja w UI, długość zapytania), bez treści wpisanych przez
 * użytkownika, bez identyfikatorów osobowych i bez fingerprintingu.
 */

export const ANALYTICS_EVENTS = {
  /** Kliknięcie głównego CTA — otwarcie szczegółów filmu */
  CTA_CLICK: 'CTA Click',
  /** Porzucenie wyszukiwarki — użytkownik wpisał tekst, ale nie wysłał zapytania */
  SEARCH_ABANDON: 'Search Abandon',
  /** Udane wysłanie wyszukiwania (min. 2 znaki po debounce) */
  SEARCH_SUBMIT: 'Search Submit',
  /** Dodanie filmu do ulubionych (konwersja) */
  FAVORITE_SUBMIT: 'Favorite Submit',
} as const;

export type AnalyticsEventProps = Record<string, string | number | boolean>;
