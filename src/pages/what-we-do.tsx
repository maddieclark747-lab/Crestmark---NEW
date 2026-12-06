import "./what-we-do.css";

import { useState } from "react";

const assets = "/assets/what-we-do";
const uploadedImages = "/images";

const mandateItems = [
  {
    title: "Residential Land Development",
    image: `${uploadedImages}/image_63.png`,
    copy: "We identify and advance residential land based on housing demand, approvals, servicing, access, feasibility and builder interest. Our work may include planning, rezoning, entitlement, master planning and infrastructure coordination with experienced local professionals. Depending on the opportunity, we may sell approved land, deliver finished lots or hold the property for further development.",
  },
  {
    title: "Industrial Land Development",
    image: `${uploadedImages}/image_62.png`,
    copy: "We acquire, entitle and position industrial land for sale to experienced developers, businesses or end users. We evaluate land use, access, utilities, environmental conditions, site configuration, infrastructure capacity and proximity to labor, logistics and economic activity. Working with local professionals and public authorities, we establish a clear development framework and strengthen marketability. Selected projects may include infrastructure coordination, site preparation or later-stage participation.",
  },
  {
    title: "Hospitality",
    image: `${uploadedImages}/image_52.png`,
    copy: "We selectively pursue existing hospitality assets where location, demand, property condition and operating strategy support a compelling investment. Potential strategies include renovation, repositioning, rebranding, adaptive reuse or operational improvements. We evaluate both the real estate and operating business, including competitive position, demand drivers, capital requirements and the strength of the proposed concept, and work with experienced operators where appropriate.",
  },
];

const multifamilyItems = [
  {
    title: "Build-to-Rent",
    image: `${uploadedImages}/AdobeStock_104819289_1.png`,
    copy: "We pursue purpose-built rental communities, including apartments, single-family homes, townhomes and mixed formats. Opportunities may range from land and early planning to entitled or under-development communities. Depending on the project, our role may span land advancement, development, capitalization and construction oversight. Completed communities may be held for long-term ownership or sold, based on market conditions and investment objectives.",
  },
  {
    title: "Multifamily Value-Add",
    image: `${uploadedImages}/image_14.png`,
    copy: "We seek to improve performance through coordinated operating changes, renovations, revenue management, amenities, repositioning or capital-structure improvements. We assess which changes can strengthen the property’s competitive position and financial performance, then coordinate execution and determine whether to retain or sell the asset after stabilization.",
  },
  {
    title: "Multifamily Acquisitions",
    image: `${uploadedImages}/image_41.png`,
    copy: "We evaluate stabilized or underperforming properties where durable fundamentals, market position and property-specific characteristics support an investment case. Some assets may offer dependable income; others may benefit from focused oversight or targeted improvements. The holding period and exit depend on the business plan and investment objectives.",
  },
];

const navItems = [
  ["About", "mandate"],
  ["What We Do", "what-we-do"],
  ["Projects", "multifamily"],
  ["Partner With Us", "opportunity"],
  ["Contact", "footer"],
];

function Button({
  children,
  href,
  variant = "gold",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "gold" | "light";
}) {
  return (
    <a className={`button button--${variant}`} href={href}>
      {children}
    </a>
  );
}

export default function WhatWeDoPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="site-shell page-what-we-do">
      <header className="header">
        <a className="brand" href="/" aria-label="Crestmark Ventures home">
          <img src={`${assets}/c237b.svg`} alt="Crestmark Ventures" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
          <span className="sr-only">Toggle navigation</span>
        </button>
        <nav
          id="main-navigation"
          className={`main-nav ${menuOpen ? "main-nav--open" : ""}`}
          aria-label="Main navigation"
        >
          {navItems.map(([label, id]) => (
            <a
              key={id}
              className={id === "what-we-do" ? "active" : ""}
              href={`#${id}`}
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </a>
          ))}
          <Button href="/submit-an-opportunity">Submit an Opportunity</Button>
        </nav>
      </header>

      <main id="top">
        <section className="hero" id="what-we-do">
          <div className="hero__content">
            <div>
              <h1>How We Develop and Invest in Real Estate</h1>
              <p>
                We identify the potential in every opportunity and develop
                thoughtful strategies to bring that vision to life.
              </p>
            </div>
            <div className="button-row">
              <Button href="/submit-an-opportunity">Submit an Opportunity</Button>
              <Button href="#mandate" variant="light">
                Learn About Us
              </Button>
            </div>
          </div>
        </section>

        <section className="mandate section-wrap" id="mandate">
          <div className="section-intro">
            <h2>Our Mandate</h2>
            <p>
              Crestmark pursues selected development and investment
              opportunities in U.S. growth markets. We assess the property,
              market, business plan, capital needs and execution requirements
              together, rather than applying one formula to every deal. We may
              enter at stages from acquisition and entitlement through
              development, repositioning or ownership, and tailor our role to
              the opportunity.
            </p>
          </div>

          <div className="mandate-list">
            {mandateItems.map((item, index) => (
              <article
                className={`mandate-row ${
                  index % 2 ? "mandate-row--reverse" : ""
                }`}
                key={item.title}
              >
                <div className="mandate-row__copy">
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
                <img src={item.image} alt="" />
              </article>
            ))}
          </div>
        </section>

        <section className="multifamily section-wrap" id="multifamily">
          <div className="section-intro section-intro--small">
            <h3>Multifamily</h3>
            <p>
              Our rental housing strategies reflect the property, market and
              path to value. We consider existing performance, development
              position, operating potential and the capital required, then
              select an approach suited to local demand.
            </p>
          </div>
          <div className="card-grid">
            {multifamilyItems.map((item) => (
              <article className="strategy-card" key={item.title}>
                <img src={item.image} alt="" />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="opportunity section-wrap" id="opportunity">
          <img src={`${uploadedImages}/image_59.png`} alt="" />
          <div className="opportunity__copy">
            <div>
              <h2>Have an Opportunity We Should Review?</h2>
              <p>
                We will identify the key considerations, share our initial
                perspective and explore whether there is a practical basis to
                move forward together.
              </p>
              <p>
                Crestmark welcomes development, investment and partnership
                opportunities within our areas of focus. Share the essential
                details and available supporting materials, and we will review
                and provide a timely initial response.
              </p>
            </div>
            <div className="button-row">
              <Button href="mailto:opportunities@crestmarkventures.com">
                Submit an Opportunity
              </Button>
              <Button
                href="mailto:contact@crestmarkventures.com"
                variant="light"
              >
                Contact Crestmark
              </Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="footer">
        <div className="footer__grid">
          <div className="footer__brand">
            <img src={`${assets}/7f617.svg`} alt="Crestmark Ventures" />
            <p>
              Land development and real estate investment
              <br />
              across U.S. growth markets.
            </p>
          </div>
          <FooterColumn
            title="Company"
            links={["About", "What We Do", "Projects"]}
          />
          <FooterColumn
            title="Connect"
            links={["Partner With Us", "Contact", "Submit an Opportunity"]}
          />
          <FooterColumn
            title="Legal"
            links={["Legal Disclaimer", "Privacy Policy", "Terms of Use"]}
          />
        </div>
        <div className="footer__bottom">
          © 2026 Crestmark Ventures. All rights reserved.
        </div>
      </footer>
    </div>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  const footerRoutes: Record<string, string> = {
    "About": "/about",
    "What We Do": "/what-we-do",
    "Projects": "/projects",
    "Partner With Us": "/partnerships",
    "Contact": "/contact",
    "Submit an Opportunity": "/submit-an-opportunity",
  };
  return (
    <div className="footer__column">
      <h3>{title}</h3>
      {links.map((link) => (
        <a href={footerRoutes[link] ?? "#top"} key={link}>
          {link}
        </a>
      ))}
    </div>
  );
}
