import { BookOpen, Moon, Sun } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { siteConfig } from '../config/site';

const THEME_OPTIONS = [
  { id: 'light', label: 'Modo claro', Icon: Sun },
  { id: 'sepia', label: 'Modo sépia', Icon: BookOpen },
  { id: 'dark', label: 'Modo noturno', Icon: Moon },
];

export default function Header({ theme, onChangeTheme }) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <div className="brand-mark" aria-hidden="true">
            {siteConfig.monogram}
          </div>
          <div className="brand-text">
            <span className="brand-title">{siteConfig.blogTitle}</span>
            <span className="brand-subtitle">{siteConfig.blogSubtitle}</span>
          </div>
        </Link>

        <div className="header-actions">
          <nav className="nav-links" aria-label="Navegação principal">
            <NavLink
              to="/"
              end
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Início
            </NavLink>
            <NavLink
              to="/obras"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Obras
            </NavLink>
            <NavLink
              to="/sobre"
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              Sobre
            </NavLink>
          </nav>

          <div className="theme-switcher" role="group" aria-label="Tema de leitura">
            {THEME_OPTIONS.map(({ id, label, Icon }) => (
              <button
                key={id}
                type="button"
                className={`theme-btn ${theme === id ? 'active' : ''}`}
                onClick={() => onChangeTheme(id)}
                title={label}
                aria-label={label}
                aria-pressed={theme === id}
              >
                <Icon size={15} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
