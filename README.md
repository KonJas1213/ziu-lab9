# ZIU LAB 9 - Movie Browser

Projekt realizuje laboratorium z integracji UI z REST API w `Vite + React + TypeScript`.

## Zakres

- React Query v5 z `QueryClientProvider` i scentralizowanymi `queryKeys`
- warm-up na Rick & Morty API
- lista popularnych filmow z paginacja
- wyszukiwanie z debouncingiem 300 ms
- modal szczegolow filmu z lazy fetch
- ulubione w `localStorage` z optimistic UI
- obsluga stanow `loading / error / empty / success`
- mockowanie HTTP przez MSW
- bonus: infinite scroll z `useInfiniteQuery`

## Uruchomienie

```bash
npm install
npm run dev
```

## Uwaga o mockach

Domyslnie ustawione jest `VITE_ENABLE_MSW=true`, wiec aplikacja dziala bez klucza TMDB.
Jesli chcesz korzystac z prawdziwego API:

1. wpisz klucz do `.env`
2. ustaw `VITE_ENABLE_MSW=false`
3. uruchom `npx msw init public --save`, aby wygenerowac pelny worker MSW
