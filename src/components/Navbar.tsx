import { Menu, Moon, Sun, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useDarkMode } from '../hooks';

const pages = [
  ['Home', '/'],
  ['About', '/about'],
  ['Journey', '/journey'],
  ['Certifications', '/certifications'],
  ['Projects', '/projects'],
  ['Contact', '/contact'],
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useDarkMode();

  return (
    <header className="site-header">
      <div className="frame nav-bar">
        <Link className="wordmark" to="/" onClick={() => setIsOpen(false)}>Ritesh Godse</Link>
        <nav id="site-nav" className={isOpen ? 'site-nav is-open' : 'site-nav'} aria-label="Main navigation">
          {pages.map(([label, path]) => (
            <NavLink key={path} to={path} end onClick={() => setIsOpen(false)}>{label}</NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" aria-label="Toggle dark mode" aria-pressed={isDark} onClick={() => setIsDark(!isDark)}>
            {isDark ? <Sun /> : <Moon />}
          </button>
          <button className="icon-button menu-toggle" aria-label="Toggle menu" aria-expanded={isOpen}
            aria-controls="site-nav" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
};
