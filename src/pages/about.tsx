import "./about.css";

import { useState } from "react";

const assets = "/assets/about";
const uploadedImages = "/images";

const leaders = [
  {
    name: "Arik Auerbach, LL.B.",
    role: "CHIEF EXECUTIVE OFFICER",
    image: `${uploadedImages}/Arik_Auerbach,_LL.B..png`,
    bio: "Arik leads Crestmark’s strategy, U.S. market expansion and real estate development and investment activities. He brings more than 25 years of legal, business and real estate experience. Before entering real estate in 2002, he practised corporate and commercial law in Canada, advising on mergers and acquisitions, financing, banking matters and corporate restructuring. Since then, he has led the identification, acquisition, capitalization and advancement of real estate assets across Canada and the United States. His experience includes industrial development, residential land development, planning and entitlement, multifamily and office acquisitions, commercial development, and single-family and townhouse communities. He has developed approximately 2,000 condominium units. His legal background informs his approach to transaction structuring, negotiation, risk management and strategic partnerships. He remains engaged from sourcing and underwriting through acquisition, financing, planning, development and execution.",
  },
  {
    name: "Ronny Bukovsky",
    role: "CHIEF INVESTMENT OFFICER",
    image: `${uploadedImages}/Ronny_Bukovsky.png`,
    bio: "Ronny leads Crestmark’s investment strategy, opportunity evaluation, acquisitions and capital deployment. He brings more than 25 years of experience in real estate investment, development, construction, business strategy and entrepreneurship. His background includes acquiring, developing and managing real estate assets, overseeing construction projects and directing business initiatives across multiple industries. Earlier in his career, he founded and operated a retail chain, building hands-on experience in operations, finance, leadership and organizational growth. Across his real estate work, he has combined investment judgment with practical understanding of how projects are capitalized, built, leased and sold. Ronny evaluates opportunities through market fundamentals, risk, financing, development and operating considerations, and the strength of the business plan. He builds strategic partnerships and long-standing business relationships, with a focus on alignment, accountability and disciplined decision-making. His approach combines strategic perspective with practical execution and a clear path to long-term value.",
  },
  {
    name: "Michael Kharlab",
    role: "MANAGING PARTNER",
    image: `${uploadedImages}/Michael_Kharlab.png`,
    bio: "Michael contributes to opportunity sourcing, investment analysis, transaction structuring, capitalization and asset strategy. Active in real estate since 2010, he has worked across residential, multifamily, commercial, mortgage and hospitality investments. His experience spans market research, acquisition, financial underwriting, debt and equity structuring, renovation and repositioning oversight, asset management and disposition planning. Before focusing on real estate, he spent approximately 20 years in information technology and telecommunications, experience that informs his analytical, systems and project-management approach.",
  },
];

const approach = [
  {
    title: "Source",
    icon: "6ad36.svg",
    text: "We use relationships, market engagement and knowledge to find opportunities where Crestmark’s capabilities can improve the outcome. We focus on fit and potential and consider where we can make a practical difference.",
  },
  {
    title: "Evaluate",
    icon: "16e6e.svg",
    text: "We test market demand, property condition, development potential, economics and execution risks to determine whether the opportunity has a credible basis to proceed.",
  },
  {
    title: "Structure",
    icon: "5dd58.svg",
    rotate: true,
    text: "We align acquisition, ownership, capital, responsibilities, timing and exit with the real estate strategy, setting clear roles and a workable path to disposition or long-term ownership.",
  },
  {
    title: "Execute",
    icon: "f3586.svg",
    text: "We stay involved in key decisions and work with qualified local professionals to respond to approvals, costs, timelines and market changes while protecting the project’s business plan.",
  },
  {
    title: "Create Value",
    icon: "336d9.svg",
    text: "Value may be realized through development profit, operating income, appreciation, refinancing or disposition. The strategy should improve the property’s position and support the intended return.",
  },
];

function Button({
  children,
  href,
  variant = "gold",
}: {
  children: React.ReactNode;
  href: string;
  variant?: "gold" | "light" | "outline";
}) {
  return (
    <a className={`button button--${variant}`} href={href}>
      {children}
    </a>
  );
}

export default function AboutPage() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="page page-about">
      <header className="header">
        <a href="/" aria-label="Crestmark Ventures home" onClick={closeMenu}>
          <img className="header__logo" src={`${assets}/8cc49.svg`} alt="Crestmark Ventures" />
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav ${menuOpen ? "nav--open" : ""}`} aria-label="Primary navigation">
          <a className="nav__active" href="/about" onClick={closeMenu}>About</a>
          <a href="/what-we-do" onClick={closeMenu}>What We Do</a>
          <a href="/projects" onClick={closeMenu}>Projects</a>
          <a href="/partnerships" onClick={closeMenu}>Partner With Us</a>
          <a href="/contact" onClick={closeMenu}>Contact</a>
          <Button href="/submit-an-opportunity">Submit an Opportunity</Button>
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <img className="hero__image" src={`${uploadedImages}/AdobeStock_229832913_1.png`} alt="" />
          <div className="hero__shade" />
          <div className="hero__content shell">
            <h1>About Crestmark Ventures</h1>
            <p>
              Crestmark Ventures combines entrepreneurial thinking, market insight and institutional
              discipline to identify opportunities and create lasting value.
            </p>
            <div className="button-row">
              <Button href="/submit-an-opportunity">Submit an Opportunity</Button>
              <Button href="#leadership" variant="light">Explore Projects</Button>
            </div>
          </div>
        </section>

        <section className="story shell" id="story">
          <div className="story__border">
            <h2>The Crestmark Story</h2>
            <p>
              Crestmark Ventures grew from a friendship of more than two decades between Arik Auerbach and
              Ronny Bukovsky, grounded in mutual trust, shared ambition and a common interest in real estate.
              Arik brought extensive Canadian development experience; Ronny brought real estate investment
              and development experience, an entrepreneurial perspective and U.S. relationships through CFPGroup.
            </p>
            <p>
              Together, they built Crestmark to pursue selected development and investment opportunities,
              with senior leadership involved from initial evaluation through execution. Today Crestmark
              combines experience in development, acquisitions, investment, financing and project execution.
              We evaluate each opportunity on its own merits, pairing institutional discipline with
              entrepreneurial judgment and direct senior involvement.
            </p>
          </div>
        </section>

        <section className="leadership" id="leadership">
          <div className="shell">
            <div className="section-intro section-intro--light">
              <h2>Experienced Leadership. Proven Execution.</h2>
              <p>
                Crestmark is led by a senior team whose collective experience flawlessly executes opportunities
                and projects across diverse markets and property sectors. The leadership model is deliberately
                hands-on, with strategic decisions remaining at the senior level. This allows Crestmark to
                combine analysis and institutional standards with the speed, flexibility and judgment required
                to act decisively.
              </p>
            </div>
            <div className="leaders">
              {leaders.map((leader, index) => (
                <article className={`leader ${index % 2 ? "leader--reverse" : ""}`} key={leader.name}>
                  <img className="leader__portrait" src={leader.image} alt={leader.name} />
                  <div className="leader__copy">
                    <h3>{leader.name}</h3>
                    <div className="eyebrow">{leader.role}</div>
                    <p>{leader.bio}</p>
                  </div>
                </article>
              ))}
            </div>
            <div className="leadership__button">
              <Button href="/submit-an-opportunity" variant="outline">Explore Projects</Button>
            </div>
          </div>
        </section>

        <section className="approach shell" id="approach">
          <div className="section-intro section-intro--center">
            <h2>Our Approach</h2>
            <p>
              We assess the market, the property and the execution path together, then structure a clear plan
              before committing resources. From initial review through implementation, we focus on feasibility,
              the right partners and capital, and decisions that can protect or strengthen the investment.
            </p>
          </div>
          <div className="approach__grid">
            {approach.map((item) => (
              <article className="approach-card" key={item.title}>
                <img
                  className={item.rotate ? "approach-card__icon approach-card__icon--rotate" : "approach-card__icon"}
                  src={`${assets}/${item.icon}`}
                  alt=""
                />
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="opportunity shell" id="opportunity">
          <img src={`${uploadedImages}/image_60.png`} alt="Crestmark team reviewing plans together" />
          <div className="opportunity__content">
            <h2>Have an Opportunity We Should Review?</h2>
            <p>
              We will identify the key considerations, share our initial perspective and explore whether there
              is a practical basis to move forward together.
            </p>
            <p>
              Crestmark welcomes development, investment and partnership opportunities within our areas of
              focus. Share the essential details and available supporting materials, and we will review and
              provide a timely initial response.
            </p>
            <div className="button-row">
              <Button href="mailto:opportunities@crestmarkventures.com">Submit an Opportunity</Button>
              <Button href="mailto:info@crestmarkventures.com" variant="outline">Contact Crestmark</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="footer">
        <div className="footer__grid shell">
          <div className="footer__brand">
            <a href="/"><img src={`${assets}/7f617.svg`} alt="Crestmark Ventures" /></a>
            <p>Land development and real estate investment across U.S. growth markets.</p>
          </div>
          <FooterColumn title="Company" links={[["About", "/about"], ["What We Do", "/what-we-do"], ["Projects", "/projects"]]} />
          <FooterColumn title="Connect" links={[["Partner With Us", "/partnerships"], ["Contact", "/contact"], ["Submit an Opportunity", "/submit-an-opportunity"]]} />
          <FooterColumn title="Legal" links={[["Legal Disclaimer", "#footer"], ["Privacy Policy", "#footer"], ["Terms of Use", "#footer"]]} />
        </div>
        <div className="footer__bottom">
          <div className="shell">© 2026 Crestmark Ventures. All rights reserved.</div>
        </div>
      </footer>
    </div>
  );
}

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="footer__column">
      <div className="eyebrow eyebrow--gold">{title}</div>
      {links.map(([label, href]) => <a href={href} key={label}>{label}</a>)}
    </div>
  );
}
