import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { trackPageview } from '../analytics/plausible';

/** Śledzenie pageviews na wszystkich trasach SPA (wymaganie LAB 12). */
export function usePageTracking() {
  const location = useLocation();

  useEffect(() => {
    trackPageview(`${location.pathname}${location.search}`);
  }, [location.pathname, location.search]);
}
