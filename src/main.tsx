import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { initAnalytics } from './analytics/plausible';
import { ToastProvider } from './context/ToastContext';
import { FavoritesProvider } from './hooks/useFavorites';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

async function enableMocking() {
  const shouldMock =
    import.meta.env.DEV &&
    (import.meta.env.VITE_ENABLE_MSW === 'true' ||
      !import.meta.env.VITE_TMDB_API_KEY);

  if (!shouldMock) {
    return;
  }

  try {
    const { worker } = await import('./mocks/browser');
    await worker.start({ onUnhandledRequest: 'bypass' });
  } catch (error) {
    console.warn('MSW nie uruchomił się — aplikacja działa bez mocków.', error);
  }
}

function renderApp() {
  initAnalytics();

  ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
      <QueryClientProvider client={queryClient}>
        <FavoritesProvider>
          <ToastProvider>
            <BrowserRouter>
              <App />
            </BrowserRouter>
          </ToastProvider>
        </FavoritesProvider>
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </React.StrictMode>,
  );
}

renderApp();
void enableMocking();
