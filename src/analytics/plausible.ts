import Plausible from 'plausible-tracker';
import type { AnalyticsEventProps } from './events';

const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN ?? 'localhost';
const enabled = import.meta.env.VITE_ENABLE_ANALYTICS === 'true';

/**
 * Plausible — privacy-first analytics (< 1 kB), bez cookies, zgodny z RODO
 * bez dodatkowego banera zgody (brak danych osobowych w sensie ePrivacy).
 * Skrypt ładowany asynchronicznie — nie blokuje renderu (brak render-blocking).
 */
export const plausible = Plausible({
  domain,
  trackLocalhost: import.meta.env.DEV,
});

export function isAnalyticsEnabled() {
  return enabled;
}

export function trackPageview(path: string) {
  if (!enabled) {
    if (import.meta.env.DEV) {
      console.info('[analytics] pageview', path);
    }
    return;
  }

  plausible.trackPageview({ url: path });
}

/**
 * Zdarzenie niestandardowe — wysyłamy tylko nazwę akcji i kontekst UI,
 * nigdy treść wyszukiwania ani danych osobowych.
 */
export function trackEvent(name: string, props?: AnalyticsEventProps) {
  const safeProps = props
    ? Object.fromEntries(
        Object.entries(props).map(([key, value]) => [key, String(value)]),
      )
    : undefined;

  if (!enabled) {
    if (import.meta.env.DEV) {
      console.info('[analytics] event', name, safeProps ?? {});
    }
    return;
  }

  plausible.trackEvent(name, { props: safeProps });
}

export function initAnalytics() {
  if (!enabled && import.meta.env.DEV) {
    console.info(
      '[analytics] Wyłączone — ustaw VITE_ENABLE_ANALYTICS=true w .env',
    );
  }
}
