import { useEffect, useState } from "react";

type Project = {
  location: string;
  title: string;
  description: string;
  scale: string;
  status: string;
  image: string;
};

const projects: Project[] = [
  {
    location: "Milton, Greater Toronto Area",
    title: "Urban Residential Community",
    description: "Condominium and townhouse community",
    scale: "650+ condo units across 3 high-rise towers, plus townhomes",
    status: "Under construction",
    image: "/assets/project-community.png",
  },
  {
    location: "Georgetown, Greater Toronto Area",
    title: "Transit-Oriented Residential Development",
    description: "High-density residential and mixed-use development",
    scale: "Approximately 1,420 residential units across seven buildings",
    status: "Planning and entitlement process underway",
    image: "/assets/project-townhomes.png",
  },
  {
    location: "Halton Hills, Greater Toronto Area",
    title: "Strategic Development Site",
    description: "Strategic employment and commercial development",
    scale: "Approximately 47 acres with more than 1,000 feet of frontage",
    status: "Currently being marketed",
    image: "/assets/project-strategic.png",
  },
  {
    location: "Phoenix, Arizona",
    title: "Urban Build-to-Rent Community",
    description: "Class A Build-to-Rent",
    scale: "56 rental homes",
    status: "Sold",
    image: "/assets/project-urban.png",
  },
  {
    location: "Scottsdale, Arizona",
    title: "Build-to-Rent Townhome Community",
    description: "Class A Build-to-Rent",
    scale: "16 townhome units",
    status: "Sold",
    image: "/assets/project-transit.png",
  },
  {
    location: "Davenport, Greater Orlando Area",
    title: "Ground-Up-Self-Storage Development",
    description: "Climate-controlled self-storage facility",
    scale: "875 units",
    status: "Currently marketed for sale",
    image: "/assets/project-self-storage.png",
  },
];

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
};

function Button({
  children,
  onClick,
  light = false,
  outline = false,
}: {
  children: React.ReactNode;
  onClick?: () => void;
  light?: boolean;
  outline?: boolean;
}) {
  return (
    <button
      className={`pill ${outline ? "pill-outline" : "pill-filled"} ${light ? "pill-light" : ""}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}

function ProjectCard({
  project,
  onOpen,
}: {
  project: Project;
  onOpen: () => void;
}) {
  return (
    <article className="project-card">
      <p className="location">{project.location}</p>
      <img
        className="project-image"
        src={project.image}
        alt={`${project.title} in ${project.location}`}
      />
      <div className="project-copy">
        <div>
          <h3>{project.title}</h3>
          <p className="description">{project.description}</p>
        </div>
        <div className="project-fact">
          <span>Scale</span>
          <p>{project.scale}</p>
        </div>
        <div className="project-fact">
          <span>Status</span>
          <p className="status">{project.status}</p>
        </div>
        <button className="detail-link" onClick={onOpen} type="button">
          View project details
          <img src="/assets/0da08.svg" alt="" />
        </button>
      </div>
    </article>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  useEffect(() => {
    document.body.style.overflow = selectedProject ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedProject]);

  return (
    <div className="site-shell">
      <header className="header">
        <button className="logo-button" onClick={() => scrollTo("top")} type="button">
          <img src="/assets/8cc49.svg" alt="Crestmark Ventures" />
        </button>
        <nav className="desktop-nav" aria-label="Main navigation">
          <button onClick={() => scrollTo("overview")}>About</button>
          <button onClick={() => scrollTo("overview")}>What we do</button>
          <button className="active" onClick={() => scrollTo("projects")}>Projects</button>
          <button onClick={() => scrollTo("opportunity")}>Partner with us</button>
          <button onClick={() => scrollTo("footer")}>Contact</button>
          <Button onClick={() => scrollTo("opportunity")}>Submit an opportunity</Button>
        </nav>
        <button
          className="menu-button"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
          type="button"
        >
          <span />
          <span />
          <span />
        </button>
        {menuOpen && (
          <nav className="mobile-nav" aria-label="Mobile navigation">
            {[
              ["About", "overview"],
              ["What we do", "overview"],
              ["Projects", "projects"],
              ["Partner with us", "opportunity"],
              ["Contact", "footer"],
            ].map(([label, id]) => (
              <button key={label} onClick={() => { scrollTo(id); setMenuOpen(false); }}>
                {label}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main id="top">
        <section className="hero">
          <img className="hero-image" src="/assets/a2435.png" alt="" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div>
              <h1>Experience Built Through Execution</h1>
              <p>
                Crestmark combines decades of real estate experience, with expertise
                spanning acquisition, development, investment and asset repositioning
                to create lasting value.
              </p>
            </div>
            <div className="button-row">
              <Button onClick={() => scrollTo("opportunity")}>Submit an opportunity</Button>
              <Button light outline onClick={() => scrollTo("overview")}>Explore what we do</Button>
            </div>
          </div>
        </section>

        <section className="overview section-pad" id="overview">
          <h2>Experience Overview</h2>
          <p>
            Crestmark’s leadership brings experience across acquisition, capitalization,
            planning, development, operations and disposition. The selected projects
            below were undertaken through organizations and partnerships led by the
            respective principals. They illustrate how the team has originated
            opportunities, structured capital, advanced approvals, overseen construction
            and operations, and pursued lease-up, sale or long-term ownership. Each
            project’s role and status are identified.
          </p>
          <Button outline onClick={() => scrollTo("footer")}>Contact Crestmark</Button>
        </section>

        <section className="projects-section" id="projects">
          <div className="projects-intro">
            <h2>Recent Projects Led by the Crestmark Team</h2>
            <p>
              The following projects highlight selected real estate development and
              investment initiatives undertaken through organizations and partnerships
              led by Arik Auerbach, as well as U.S. initiatives undertaken through GFP
              Group and partnerships led by Ronny Bukovsky. Spanning build-to-rent and
              land development, the portfolio reflects experience across the investment
              and development lifecycle, from opportunity origination, acquisition and
              capitalization through planning, development strategy, construction,
              marketing, sales, lease-up and disposition.
            </p>
          </div>
          <div className="project-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.title}
                project={project}
                onOpen={() => setSelectedProject(project)}
              />
            ))}
          </div>
        </section>

        <section className="opportunity-wrap section-pad" id="opportunity">
          <div className="opportunity">
            <img
              src="/assets/7f7af.png"
              alt="Business partners discussing an opportunity"
            />
            <div className="opportunity-copy">
              <h2>Have an Opportunity We Should Review?</h2>
              <p>
                We will identify the key considerations, share our initial perspective
                and explore whether there is a practical basis to move forward together.
              </p>
              <p>
                Crestmark welcomes development, investment and partnership opportunities
                within our areas of focus. Share the essential details and available
                supporting materials, and we will review and provide a timely initial
                response.
              </p>
              <div className="button-row">
                <Button onClick={() => scrollTo("footer")}>Submit an opportunity</Button>
                <Button outline onClick={() => scrollTo("footer")}>Contact Crestmark</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="footer">
        <div className="footer-grid">
          <div className="footer-brand">
            <img src="/assets/7f617.svg" alt="Crestmark Ventures" />
            <p>Land development and real estate investment across U.S. growth markets.</p>
          </div>
          <div>
            <h3>Company</h3>
            <button onClick={() => scrollTo("overview")}>About</button>
            <button onClick={() => scrollTo("overview")}>What We Do</button>
            <button onClick={() => scrollTo("projects")}>Projects</button>
          </div>
          <div>
            <h3>Connect</h3>
            <button onClick={() => scrollTo("opportunity")}>Partner With Us</button>
            <a href="mailto:hello@crestmarkventures.com">Contact</a>
            <button onClick={() => scrollTo("opportunity")}>Submit an Opportunity</button>
          </div>
          <div>
            <h3>Legal</h3>
            <a href="#legal">Legal Disclaimer</a>
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Use</a>
          </div>
        </div>
        <div className="copyright">© 2026 Crestmark Ventures. All rights reserved.</div>
      </footer>

      {selectedProject && (
        <div
          className="dialog-backdrop"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <div className="project-dialog" role="dialog" aria-modal="true" aria-labelledby="dialog-title">
            <button
              className="dialog-close"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project details"
              type="button"
            >
              ×
            </button>
            <img src={selectedProject.image} alt="" />
            <div>
              <p className="location">{selectedProject.location}</p>
              <h2 id="dialog-title">{selectedProject.title}</h2>
              <p>{selectedProject.description}</p>
              <div className="dialog-facts">
                <p><span>Scale</span>{selectedProject.scale}</p>
                <p><span>Status</span>{selectedProject.status}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
