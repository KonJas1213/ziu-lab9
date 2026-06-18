import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { PageTransition } from './components/PageTransition';
import { ToastContainer } from './components/ToastContainer';
import { usePageTracking } from './hooks/usePageTracking';
import { FavoritesPage } from './pages/FavoritesPage';
import { HomePage } from './pages/HomePage';
import { Lab12AnalysisPage } from './pages/Lab12AnalysisPage';

function App() {
  const location = useLocation();
  usePageTracking();

  return (
    <div className="app-layout">
      <Navbar />

      <div className="page-shell">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageTransition>
                  <HomePage />
                </PageTransition>
              }
            />
            <Route
              path="/ulubione"
              element={
                <PageTransition>
                  <FavoritesPage />
                </PageTransition>
              }
            />
            <Route
              path="/analiza"
              element={
                <PageTransition>
                  <Lab12AnalysisPage />
                </PageTransition>
              }
            />
          </Routes>
        </AnimatePresence>
      </div>

      <ToastContainer />
    </div>
  );
}

export default App;
