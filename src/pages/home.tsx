import "./home.css";

import { useRef, useState } from "react";

const asset = (name: string) => `/assets/home/${name}`;

const services = [
  {
    title: "Residential Land Development",
    image: "4a2b7.png",
    copy: "We identify and advance residential land through market analysis, planning, entitlement, infrastructure coordination and builder-focused execution.",
  },
  {
    title: "Industrial",
    image: "af004.png",
    copy: "We acquire, entitle and position industrial land for developers, businesses and end users, with selective participation in site preparation.",
  },
  {
    title: "Multifamily Development",
    image: "281d3.png",
    copy: "We pursue ground-up development, acquisitions and value-add strategies to strengthen property performance and long-term value.",
  },
  {
    title: "Build-to-Rent",
    image: "22b45.png",
    copy: "We pursue purpose-built rental communities, with roles that may include land advancement, project development, capitalization and construction oversight.",
  },
  {
    title: "Hospitality",
    image: "7470e.png",
    copy: "We selectively consider existing hospitality assets where market fundamentals, property potential and experienced operators support a compelling plan.",
  },
];

const footerColumns = [
  { heading: "Company", links: ["About", "What We Do", "Projects"] },
  {
    heading: "Connect",
    links: ["Partner With Us", "Contact", "Submit an Opportunity"],
  },
  {
    heading: "Legal",
    links: ["Legal Disclaimer", "Privacy Policy", "Terms of Use"],
  },
];

const footerRoutes: Record<string, string> = {
  "About": "/about",
  "What We Do": "/what-we-do",
  "Projects": "/projects",
  "Partner With Us": "/partnerships",
  "Contact": "/contact",
  "Submit an Opportunity": "/submit-an-opportunity",
  "Legal Disclaimer": "#top",
  "Privacy Policy": "#top",
  "Terms of Use": "#top",
};

const footerLinkRoute = (link: string) => footerRoutes[link] ?? "#top";

function Button({
  children,
  href,
  secondary = false,
  light = false,
}: {
  children: React.ReactNode;
  href: string;
  secondary?: boolean;
  light?: boolean;
}) {
  return (
    <a
      className={`pill ${secondary ? "pill-secondary" : "pill-primary"} ${light ? "pill-light" : ""}`}
      href={href}
    >
      <span>{children}</span>
      <img className="pill-arrow" src={asset(light ? "0a541.svg" : "6ca2a.svg")} alt="" />
    </a>
  );
}

export default function HomePage() {
  const carousel = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  function moveServices(direction: number) {
    carousel.current?.scrollBy({
      left: direction * Math.min(carousel.current.clientWidth * 0.84, 455),
      behavior: "smooth",
    });
  }

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell page-home">
      <header className="nav">
        <a href="/" aria-label="Crestmark Ventures home">
          <img className="nav-logo" src={asset("c237b.svg")} alt="Crestmark Ventures" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <nav className={menuOpen ? "nav-links is-open" : "nav-links"} aria-label="Primary navigation">
          <a href="/about" onClick={closeMenu}>About</a>
          <a href="/what-we-do" onClick={closeMenu}>What We Do</a>
          <a href="/projects" onClick={closeMenu}>Projects</a>
          <a href="/partnerships" onClick={closeMenu}>Partner With Us</a>
          <a href="/contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="/submit-an-opportunity" onClick={closeMenu}>
            Submit an Opportunity
          </a>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img className="hero-image" src={asset("f09a6.png")} alt="" />
          <div className="hero-shade" />
          <div className="hero-content">
            <h1>Development and Real Estate Investment Across U.S. Markets</h1>
            <p>
              Crestmark Ventures brings together real estate developers and investors to identify,
              structure and execute development and investment opportunities.
            </p>
            <div className="button-row">
              <Button href="/submit-an-opportunity">Submit an Opportunity</Button>
              <Button href="/what-we-do" secondary light>Explore What We Do</Button>
            </div>
          </div>
        </section>

        <section className="split-section about" id="about">
          <div className="split-copy">
            <h2>Built Around Opportunity.<br />Driven by Execution.</h2>
            <p>
              Crestmark’s leadership brings experience in real estate development, investment and
              transactions across the United States and Canada.
            </p>
            <p>
              That experience supports our focus on U.S. growth markets. Leadership experience is
              presented separately from current Crestmark activity, with each project’s context and
              role identified.
            </p>
            <Button href="/projects" secondary>About Crestmark</Button>
          </div>
          <div className="image-frame about-image">
            <img src={asset("a149d.png")} alt="Crestmark team in a business meeting" />
          </div>
        </section>

        <section className="services" id="services">
          <div className="section-heading-row">
            <h2>Our Services</h2>
            <div className="carousel-controls">
              <button type="button" onClick={() => moveServices(-1)} aria-label="Previous services">
                <img src={asset("2ee7b.svg")} alt="" />
              </button>
              <button type="button" onClick={() => moveServices(1)} aria-label="Next services">
                <img src={asset("b5cf7.svg")} alt="" />
              </button>
            </div>
          </div>
          <div className="service-track" ref={carousel}>
            {services.map((service) => (
              <article className="service-card" key={service.title}>
                <img className="service-image" src={asset(service.image)} alt="" />
                <div className="service-copy">
                  <h3>{service.title}</h3>
                  <p>{service.copy}</p>
                  <a href="/submit-an-opportunity">View more</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="experience" id="projects">
          <div className="image-frame experience-image">
            <img src={asset("f6ec7.png")} alt="Real estate professionals reviewing plans" />
          </div>
          <div>
            <h2>A Platform Built on Established Experience</h2>
            <p>
              Crestmark’s leadership brings experience in real estate development, investment and
              transactions across the United States and Canada. That experience supports our focus
              on U.S. growth markets. Leadership experience is presented separately from current
              Crestmark activity, with each project’s context and role identified.
            </p>
            <Button href="/what-we-do">View Projects</Button>
          </div>
        </section>

        <section className="relationships" id="partnerships">
          <h2>Building Strong Relationships</h2>
          <div className="relationships-copy">
            <p>
              Real estate value is often created when complementary experience, local knowledge,
              resources and execution come together around a clear strategy.
            </p>
            <p>
              Crestmark approaches partnerships with an entrepreneurial mindset and institutional
              discipline, aligning interests and structuring relationships around each opportunity.
              We remain actively involved in key decisions, leveraging complementary capabilities
              to navigate complexity and drive successful outcomes.
            </p>
          </div>
          <Button href="/submit-an-opportunity" secondary>Partner With Crestmark</Button>
        </section>

        <section className="opportunity" id="opportunity">
          <div className="opportunity-copy">
            <h2>Have an Opportunity We Should Review?</h2>
            <p>
              We will identify the key considerations, share our initial perspective and explore
              whether there is a practical basis to move forward together.
            </p>
            <p>
              Crestmark welcomes development, investment and partnership opportunities within our
              areas of focus. Share the essential details and available supporting materials, and
              we will review and provide a timely initial response.
            </p>
            <div className="button-row">
              <Button href="mailto:opportunities@crestmarkventures.com">Submit an Opportunity</Button>
              <Button href="mailto:contact@crestmarkventures.com" secondary>Contact Crestmark</Button>
            </div>
          </div>
          <img className="opportunity-image" src={asset("f13ef.png")} alt="Business partners discussing an opportunity" />
        </section>
      </main>

      <footer>
        <div className="footer-main">
          <div className="footer-brand">
            <img src={asset("7f617.svg")} alt="Crestmark Ventures" />
            <p>Land development and real estate investment<br />across U.S. growth markets.</p>
          </div>
          {footerColumns.map((column) => (
            <div className="footer-column" key={column.heading}>
              <h3>{column.heading}</h3>
              {column.links.map((link) => (
                <a href={footerLinkRoute(link)} key={link}>
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="copyright">© 2026 Crestmark Ventures. All rights reserved.</div>
      </footer>
    </div>
  );
}
