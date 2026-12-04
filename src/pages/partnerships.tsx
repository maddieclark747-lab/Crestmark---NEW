import "./partnerships.css";

import { useEffect, useState } from "react";

const assets = {
  hero: "/assets/partnerships/c295f.png",
  team: "/assets/partnerships/3b0f4.png",
  meeting: "/assets/partnerships/a153b.png",
  logo: "/assets/partnerships/c237b.svg",
  footerLogo: "/assets/partnerships/7f617.svg",
  operating: "/assets/partnerships/a2257.svg",
  developers: "/assets/partnerships/5fa81.svg",
  capital: "/assets/partnerships/71074.svg",
  owners: "/assets/partnerships/553de.svg",
};

const partnerTypes = [
  {
    title: "Operating Partners",
    icon: assets.operating,
    house: true,
    body: "Multifamily, hospitality and specialized operators whose sector expertise can strengthen execution, operating performance and the long-term investment strategy.",
  },
  {
    title: "Developers",
    icon: assets.developers,
    body: "Experienced teams with market knowledge, local relationships and execution capabilities that complement Crestmark’s investment, development and capital structuring experience.",
  },
  {
    title: "Capital Partners",
    icon: assets.capital,
    body: "Capital partners seeking well-structured real estate investments supported by sound fundamentals, leadership, defined responsibilities and a credible path to execution.",
  },
  {
    title: "Property Owners",
    icon: assets.owners,
    body: "Owners seeking a partner to evaluate a property, define a viable strategy and create a path forward. We can help assess development potential, structure a transaction and assemble the local team needed to advance the property.",
  },
];

const strengths = [
  {
    title: "Development and Investment Perspective",
    body: "Decades of hands-on experience across acquisitions, residential land, multifamily, value-add investments, commercial real estate, industrial development and hospitality, providing perspective across both development and investment decisions.",
  },
  {
    title: "Transaction and Capital Structuring",
    body: "The ability to assess project economics, structure ownership and partnership arrangements, secure appropriate financing and match the capital structure to the business plan.",
  },
  {
    title: "Executive Project Leadership",
    body: "Clear direction and accountability across the strategic, financial and execution decisions that influence the investment.",
  },
  {
    title: "Relationships and Team Assembly",
    body: "Established relationships across brokerage, consulting, financing, development and operations, enabling Crestmark to assemble the capabilities required for each opportunity.",
  },
];

const footerGroups = [
  { title: "Company", links: ["About", "What We Do", "Projects"] },
  { title: "Connect", links: ["Partner With Us", "Contact", "Submit an Opportunity"] },
  { title: "Legal", links: ["Legal Disclaimer", "Privacy Policy", "Terms of Use"] },
];

function ActionButton({
  children,
  secondary = false,
  onClick,
}: {
  children: React.ReactNode;
  secondary?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      className={`action-button${secondary ? " action-button--secondary" : ""}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

export default function PartnershipsPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    document.body.style.overflow = dialogOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [dialogOpen]);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="site-shell page-partnerships">
      <header className="site-header">
        <a aria-label="Crestmark Ventures home" className="brand" href="#top">
          <img alt="Crestmark Ventures" height="46" src={assets.logo} width="177" />
        </a>
        <button
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          className="menu-toggle"
          onClick={() => setMenuOpen((open) => !open)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        <nav
          aria-label="Primary navigation"
          className={menuOpen ? "primary-nav is-open" : "primary-nav"}
        >
          <a href="#about" onClick={() => setMenuOpen(false)}>
            About
          </a>
          <a href="#strengths" onClick={() => setMenuOpen(false)}>
            What We Do
          </a>
          <a href="#look-for" onClick={() => setMenuOpen(false)}>
            Projects
          </a>
          <a className="active" href="#partners" onClick={() => setMenuOpen(false)}>
            Partner With Us
          </a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>
            Contact
          </a>
          <button
            className="nav-cta"
            onClick={() => {
              setMenuOpen(false);
              setDialogOpen(true);
            }}
            type="button"
          >
            Submit an Opportunity
          </button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img
            alt="Business partners shaking hands in a meeting"
            className="hero__image"
            src={assets.hero}
          />
          <div className="hero__overlay" />
          <div className="hero__content">
            <div>
              <h1>
                Building Strong
                <br />
                Partnerships and Foundations
              </h1>
              <p>
                Crestmark collaborates with experienced partners who contribute the expertise,
                relationships, assets and capital needed to advance each investment strategy.
              </p>
            </div>
            <div className="button-row">
              <ActionButton onClick={() => setDialogOpen(true)}>Submit an Opportunity</ActionButton>
              <ActionButton secondary onClick={() => scrollTo("contact")}>
                Contact Crestmark
              </ActionButton>
            </div>
          </div>
        </section>

        <section className="section partners" id="partners">
          <div className="section-heading section-heading--center">
            <h2>Who We Partner With</h2>
            <p>
              The right structure depends on the opportunity. Crestmark may acquire directly, form a
              joint venture, co-sponsor an investment or define development, operating and
              investment responsibilities. We seek arrangements that align interests, make
              decision-making clear and match the capital structure to the business plan.
            </p>
          </div>
          <div className="partner-grid">
            {partnerTypes.map((partner) => (
              <article className="partner-card" key={partner.title}>
                {partner.house ? (
                  <span className="house-icon">
                    <span />
                    <img alt="" height="24" src={partner.icon} width="24" />
                  </span>
                ) : (
                  <img alt="" className="partner-icon" height="36" src={partner.icon} width="36" />
                )}
                <div>
                  <h3>{partner.title}</h3>
                  <p>{partner.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="strengths-section" id="strengths">
          <div className="section">
            <div className="section-heading">
              <h2>
                What Crestmark
                <br className="desktop-break" /> Brings to the Table
              </h2>
              <p>
                Crestmark brings development and investment judgment, transaction and capital
                structuring, and relationships to assemble the right team. Senior leadership remains
                involved in strategy, risk and execution, with local partners adding specialized
                capabilities where needed.
              </p>
            </div>
            <div className="strength-grid">
              {strengths.map((strength) => (
                <article key={strength.title}>
                  <h3>{strength.title}</h3>
                  <p>{strength.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section split-section" id="look-for">
          <div className="split-section__copy">
            <h2>What We Look For</h2>
            <p>
              We look for well-positioned real estate, a clear path to value creation and sound
              economics. We value experienced counterparties who bring relevant capabilities, make
              timely decisions and communicate transparently. Responsibilities, capital commitments
              and financial objectives should be understood from the outset so the partners can
              protect the investment and pursue its full potential.
            </p>
          </div>
          <img
            alt="A real estate team collaborating around a table"
            height="324"
            src={assets.team}
            width="568"
          />
        </section>

        <section className="section opportunity" id="contact">
          <img
            alt="Business leaders discussing an investment opportunity"
            height="533"
            src={assets.meeting}
            width="610"
          />
          <div className="opportunity__copy">
            <div>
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
            </div>
            <div className="button-row">
              <ActionButton onClick={() => setDialogOpen(true)}>Submit an Opportunity</ActionButton>
              <ActionButton
                secondary
                onClick={() => (window.location.href = "mailto:info@crestmarkventures.com")}
              >
                Contact Crestmark
              </ActionButton>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer" id="about">
        <div className="footer-grid">
          <div className="footer-intro">
            <a aria-label="Crestmark Ventures home" href="#top">
              <img alt="Crestmark Ventures" height="60" src={assets.footerLogo} width="230" />
            </a>
            <p>
              Land development and real estate investment
              <br />
              across U.S. growth markets.
            </p>
          </div>
          {footerGroups.map((group) => (
            <div className="footer-group" key={group.title}>
              <h3>{group.title}</h3>
              <div>
                {group.links.map((link) => (
                  <a
                    href={link === "Submit an Opportunity" ? "#contact" : "#top"}
                    key={link}
                    onClick={(event) => {
                      if (link === "Submit an Opportunity") {
                        event.preventDefault();
                        setDialogOpen(true);
                      }
                    }}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="copyright">© 2026 Crestmark Ventures. All rights reserved.</div>
      </footer>

      {dialogOpen && (
        <div
          aria-labelledby="dialog-title"
          aria-modal="true"
          className="dialog-backdrop"
          role="dialog"
          onMouseDown={(event) => {
            if (event.currentTarget === event.target) setDialogOpen(false);
          }}
        >
          <div className="dialog">
            <button
              aria-label="Close form"
              className="dialog-close"
              onClick={() => setDialogOpen(false)}
              type="button"
            >
              ×
            </button>
            {submitted ? (
              <div className="success-message">
                <span>Thank you</span>
                <h2 id="dialog-title">Your opportunity has been received.</h2>
                <p>Our team will review the details and provide a timely initial response.</p>
                <ActionButton
                  onClick={() => {
                    setSubmitted(false);
                    setDialogOpen(false);
                  }}
                >
                  Close
                </ActionButton>
              </div>
            ) : (
              <>
                <span className="eyebrow">Partner With Crestmark</span>
                <h2 id="dialog-title">Submit an Opportunity</h2>
                <p>Share the essential details and we’ll be in touch.</p>
                <form
                  onSubmit={(event) => {
                    event.preventDefault();
                    setSubmitted(true);
                  }}
                >
                  <label>
                    Name
                    <input name="name" required type="text" />
                  </label>
                  <label>
                    Email
                    <input name="email" required type="email" />
                  </label>
                  <label>
                    Opportunity details
                    <textarea name="details" required rows={4} />
                  </label>
                  <ActionButton>Send Opportunity</ActionButton>
                </form>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
