import { NavLink } from 'react-router-dom';
import { useFavorites } from '../hooks/useFavorites';

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  `nav-link${isActive ? ' nav-link-active' : ''}`;

export function Navbar() {
  const { favorites } = useFavorites();

  return (
    <nav className="navbar" aria-label="Główna nawigacja">
      <div className="navbar-brand">Movie Browser</div>
      <div className="navbar-links">
        <NavLink to="/" className={navLinkClass} end>
          Filmy
        </NavLink>
        <NavLink to="/ulubione" className={navLinkClass}>
          Ulubione
          {favorites.length > 0 ? (
            <span className="nav-badge">{favorites.length}</span>
          ) : null}
        </NavLink>
        <NavLink to="/analiza" className={navLinkClass}>
          Analiza LAB12
        </NavLink>
      </div>
    </nav>
  );
}
