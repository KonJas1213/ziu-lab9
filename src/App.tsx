import { AnimatePresence } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { PageTransition } from './components/PageTransition';
import { ToastContainer } from './components/ToastContainer';
import { FavoritesPage } from './pages/FavoritesPage';
import { HomePage } from './pages/HomePage';

function App() {
  const location = useLocation();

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
          </Routes>
        </AnimatePresence>
      </div>

      <ToastContainer />
    </div>
  );
}

export default App;
