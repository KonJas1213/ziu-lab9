import { delay, http, HttpResponse } from 'msw';

const TMDB_BASE = 'https://api.themoviedb.org/3';

function createMovie(id: number, title: string) {
  return {
    id,
    title,
    overview: `Opis testowy dla filmu ${title}.`,
    poster_path: null,
    release_date: '2024-01-01',
    vote_average: 7.4,
    genre_ids: [28, 18],
  };
}

export const handlers = [
  http.get(`${TMDB_BASE}/movie/popular`, async ({ request }) => {
    await delay(600);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? '1');
    const shouldFail = url.searchParams.get('mockError') === '1';

    if (shouldFail) {
      return HttpResponse.json(
        { status_message: 'Invalid API key.' },
        { status: 401 },
      );
    }

    return HttpResponse.json({
      page,
      total_pages: 8,
      total_results: 160,
      results: Array.from({ length: 20 }, (_, index) =>
        createMovie(page * 100 + index, `Popularny film ${page}-${index + 1}`),
      ),
    });
  }),

  http.get(`${TMDB_BASE}/search/movie`, async ({ request }) => {
    await delay(500);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? '1');
    const query = (url.searchParams.get('query') ?? '').toLowerCase();

    const results = query
      ? Array.from({ length: 6 }, (_, index) =>
          createMovie(
            page * 200 + index,
            `${query.toUpperCase()} wynik ${page}-${index + 1}`,
          ),
        )
      : [];

    return HttpResponse.json({
      page,
      total_pages: 3,
      total_results: results.length * 3,
      results,
    });
  }),

  http.get(`${TMDB_BASE}/movie/:id`, async ({ params }) => {
    await delay(350);
    const id = Number(params.id);

    return HttpResponse.json({
      id,
      title: `Szczegóły filmu ${id}`,
      overview:
        'To przykładowy opis filmu zwrócony przez MSW, używany gdy nie ma prawdziwego klucza TMDB.',
      poster_path: null,
      backdrop_path: null,
      release_date: '2024-01-01',
      vote_average: 7.8,
      runtime: 121,
      genres: [
        { id: 28, name: 'Akcja' },
        { id: 18, name: 'Dramat' },
      ],
    });
  }),

  http.get('https://rickandmortyapi.com/api/character', async ({ request }) => {
    await delay(300);
    const url = new URL(request.url);
    const page = Number(url.searchParams.get('page') ?? '1');

    return HttpResponse.json({
      info: { count: 40, pages: 2, next: page < 2 ? 'next' : null },
      results: Array.from({ length: 20 }, (_, index) => ({
        id: page * 100 + index,
        name: `Rick&Morty ${page}-${index + 1}`,
        status: 'Alive',
        species: 'Human',
        image: 'https://placehold.co/200x200/0f172a/f8fafc?text=RAM',
      })),
    });
  }),
];
