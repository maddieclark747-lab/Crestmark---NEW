import "./site-header.css";

import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navLinks = [
  { label: "About", to: "/about" },
  { label: "What We Do", to: "/what-we-do" },
  { label: "Projects", to: "/projects" },
  { label: "Partner With Us", to: "/partnerships" },
  { label: "Contact", to: "/contact" },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="site-nav">
      <Link className="site-nav__logo" to="/" aria-label="Crestmark Ventures home">
        <img src="/assets/8cc49.svg" alt="Crestmark Ventures" width="177" height="46" />
      </Link>
      <button
        aria-controls="site-nav-links"
        aria-expanded={menuOpen}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        className="site-nav__toggle"
        onClick={() => setMenuOpen((open) => !open)}
        type="button"
      >
        <span />
        <span />
        <span />
      </button>
      <nav
        aria-label="Main navigation"
        className={`site-nav__links ${menuOpen ? "site-nav__links--open" : ""}`}
        id="site-nav-links"
      >
        {navLinks.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            {link.label}
          </NavLink>
        ))}
        <Link className="site-nav__cta" to="/submit-an-opportunity">
          Submit an Opportunity
        </Link>
      </nav>
    </header>
  );
}
