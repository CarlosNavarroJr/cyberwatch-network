import { useRef, useState } from "react";
import { navigationLinks } from "../data/navigation";

import "./Navbar.css";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);

  function handleKeyDown(event) {
    if (event.key !== "Escape" || !isMenuOpen) {
      return;
    }

    const menuToggle = menuToggleRef.current;

    if (!menuToggle || menuToggle.getClientRects().length === 0) {
      return;
    }

    closeMenu();
    menuToggle.focus();
  }

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <header className="site-header" onKeyDown={handleKeyDown}>
      <div className="container navbar">
        <a
          href="#home"
          className="navbar-brand"
          onClick={closeMenu}
          aria-label="CyberWatchNetwork homepage"
        >
          <svg
            className="navbar-logo"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 2 20 5v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5l8-3Z" />
            <path d="m9 12 2 2 4-4" />
          </svg>

          <span className="navbar-brand-text">
            <span className="navbar-brand-name">
              CyberWatch<span>Network</span>
            </span>

            <span className="navbar-tagline">
              Cybersecurity News & Analysis
            </span>
          </span>
        </a>

        <button
          ref={menuToggleRef}
          className="navbar-toggle"
          type="button"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
          aria-expanded={isMenuOpen}
          aria-controls="primary-navigation"
          onClick={() => setIsMenuOpen((wasOpen) => !wasOpen)}
        >
          <span aria-hidden="true">{isMenuOpen ? "x" : "☰"}</span>
        </button>

        <nav
          id="primary-navigation"
          className={`navbar-menu ${isMenuOpen ? "navbar-menu-open" : ""}`}
          aria-label="Main navigation"
        >
          <ul className="navbar-links">
            {navigationLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="navbar-link" onClick={closeMenu}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
