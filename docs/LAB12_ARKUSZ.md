# LAB 12 — Arkusz odpowiedzi

**Projekt:** Movie Browser (`ziu-lab9`)  
**Ścieżka analityki:** Plausible (`plausible-tracker`)  
**Link do repozytorium:** https://github.com/KonJas1213/ziu-lab9

---

## A. Eksploracja narzędzi (pkt 2.3)

### 1. Zdarzenia GA4 — domyślne vs wymagające implementacji

**Domyślnie (enhanced measurement):** `page_view`, `scroll`, `click` (outbound), `view_search_results`, `video_*`, `file_download`, `form_start`, `form_submit`.

**Wymagają implementacji:** zdarzenia niestandardowe (`custom events`), konwersje biznesowe (np. `add_to_favorites`), parametry kontekstu (np. `location`, `movie_id`), e-commerce events.

### 2. Microsoft Clarity vs Hotjar Free

**Wybrałbym: Clarity** — darmowe nagrania sesji, heatmapy i brak limitu 35 sesji/dzień jak w Hotjar Free. Hotjar ma lepsze ankiety, ale do diagnostyki UX w projekcie studenckim Clarity jest wystarczający i bez opłat.

### 3. Rozmiar paczek (Bundlephobia)

- `react-ga4`: ~1.5 kB min+gzip (zależność od `@types` i wersji)
- `plausible-tracker`: ~0.5 kB min+gzip

**Różnica:** Plausible jest lżejszy o ok. 1 kB — mniejszy wpływ na LCP/TBT.

### 4. Baner cookie w Polsce

**GA4 (via GTM lub react-ga4)** wymaga zgody użytkownika (cookies `_ga`, identyfikatory) — zgodnie ze stanowiskiem UODO i dyrektywą ePrivacy.

**Plausible** — bez cookies, bez danych osobowych, nie wymaga banera (przy wdrożeniu zgodnym z dokumentacją).

---

## A. Integracja w projekcie

| Wymaganie | Implementacja |
|---|---|
| Pageviews | `usePageTracking()` — trasy `/`, `/ulubione`, `/analiza` |
| Zdarzenie 1: CTA Click | Klik plakatu / „Szczegóły” — `src/analytics/track.ts` |
| Zdarzenie 2: Search Abandon | `onBlur` gdy 1 znak — bez treści zapytania |
| Zdarzenie 3: Search Submit | Po debounce ≥ 2 znaki — tylko `queryLength` |
| Zdarzenie 4: Favorite Submit | Dodanie do ulubionych — tylko `movieId` |
| RODO | Komentarze w `src/analytics/events.ts` i `track.ts` |

Weryfikacja: DevTools → Network → żądania do `plausible.io` (async, nie render-blocking). W dev bez konta: logi `[analytics]` w konsoli.

---

## B. Wyniki analizy CSV

Plik: `public/data/sessions_lab12.csv` (210 sesji, dane syntetyczne)

### B1. Bounce rate per strona

| Strona | Bounce rate |
|---|---|
| home | 72.5% (58/80) |
| about | 46.7% (21/45) |
| form | 18.2% (10/55) |
| confirm | 0.0% (0/30) |

**Najwyższy bounce:** `home`  
**Hipoteza:** użytkownik nie widzi jasnej wartości na pierwszym ekranie; CTA „Szukaj filmu” jest zbyt mało widoczny.  
**Mapowanie na Movie Browser:** strona główna `/`.

### B2. Drop-off formularza

| Krok | Ukończenie |
|---|---|
| Krok 1 | 100.0% (55/55) |
| Krok 2 | 61.8% (34/55) |
| Krok 3 | 38.2% (21/55) |
| Krok 4 | 21.8% (12/55) |

**Największy drop-off:** przejście Krok 1 → Krok 2 (−38.2 p.p.)  
**Hipoteza:** użytkownicy nie rozumieją wymogu min. 2 znaków w wyszukiwarce.  
**Mapowanie:** pole wyszukiwania na `/`.

### B3. Top 5 kliknięć

| # | Element | Kliknięcia |
|---|---|---|
| 1 | nav_ulubione | 32 |
| 2 | favorite_btn | 29 |
| 3 | nav_filmy | 29 |
| 4 | movie_card | 27 |
| 5 | pagination_next | 24 |

---

## C. Propozycje iteracji projektu

### Iteracja 1

| Pole | Treść |
|---|---|
| Problem (dane) | Bounce rate `home` = 72.5%; `movie_card` tylko 27 kliknięć na 210 sesji |
| Hipoteza | Hero nie kieruje uwagi na wyszukiwarkę — użytkownik odchodzi bez interakcji |
| Proponowana zmiana | Większy kontrastowy CTA „Szukaj filmu” w sekcji hero na `/` |
| Metryka sukcesu | Wzrost kliknięć CTA o min. 20% |
| Wysiłek | Niski |

### Iteracja 2

| Pole | Treść |
|---|---|
| Problem (dane) | Drop-off Krok 1→2 formularza = 38.2 p.p. |
| Hipoteza | Brak podpowiedzi o min. 2 znakach powoduje porzucenie wyszukiwania |
| Proponowana zmiana | Podpowiedź pod polem + walidacja inline na `HomePage` |
| Metryka sukcesu | Wzrost eventów `Search Submit` o min. 15% |
| Wysiłek | Niski |

### Iteracja 3

| Pole | Treść |
|---|---|
| Problem (dane) | `favorite_btn` — 29 kliknięć vs potencjał przy 210 sesjach |
| Hipoteza | Ikona ulubionych jest mało widoczna; brak feedbacku po akcji |
| Proponowana zmiana | Wyraźniejszy stan ❤️ + toast (już wdrożony w LAB 10) + A/B test rozmiaru |
| Metryka sukcesu | Wzrost `Favorite Submit` o min. 25% |
| Wysiłek | Średni |

---

## RODO — checklist

- [x] Brak zbierania treści wyszukiwania — tylko `queryLength`
- [x] Session ID w CSV to UUID bez danych osobowych
- [x] Plausible bez cookies (privacy-first)
- [x] Komentarze RODO przy każdym evencie w kodzie
- [ ] Polityka prywatności — do uzupełnienia przy wdrożeniu produkcyjnym
- [ ] Cookie consent — wymagany tylko przy GA4, nie przy Plausible
