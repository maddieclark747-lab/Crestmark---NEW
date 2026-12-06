import "./site-header.css";

import { Link, NavLink } from "react-router-dom";

const navLinks = [
  { label: "About", to: "/about" },
  { label: "What We Do", to: "/what-we-do" },
  { label: "Projects", to: "/projects" },
  { label: "Partner With Us", to: "/partnerships" },
  { label: "Contact", to: "/contact" },
];

export default function SiteHeader() {
  return (
    <header className="site-nav">
      <Link className="site-nav__logo" to="/" aria-label="Crestmark Ventures home">
        <img src="/assets/8cc49.svg" alt="Crestmark Ventures" width="177" height="46" />
      </Link>
      <nav className="site-nav__links" aria-label="Main navigation">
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
