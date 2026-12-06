import { useEffect, useState } from "react";

import { Link } from "react-router-dom";

import SiteHeader from "../components/SiteHeader";

import "./projects.css";

type Project = {
  location: string;
  title: string;
  description: string;
  details: string;
  role: string;
  scale: string;
  status: string;
  image: string;
};

const projects: Project[] = [
  {
    location: "Milton, Greater Toronto Area",
    title: "Urban Residential Community",
    description: "Condominium and townhouse community",
    details:
      "Master-planned residential community with more than 650 condominium units across three high-rise towers, plus townhomes. Arik originated the opportunity and led acquisition, planning, capitalization and development strategy. His role also included directing sales, marketing and project launch. The project is advancing through phased construction.",
    role: "Lead Sponsor, Co-Owner and Development Principal",
    scale: "650+ condo units across 3 high-rise towers, plus townhomes",
    status: "Under construction",
    image: "/assets/project-community.png",
  },
  {
    location: "Georgetown, Greater Toronto Area",
    title: "Transit-Oriented Residential Development",
    description: "High-density residential and mixed-use development",
    details:
      "Proposed transit-oriented, mixed-use community near the Georgetown GO Station, with approximately 1,420 residential units across seven buildings on about seven acres. As lead sponsor and co-owner, Arik leads the project vision, development strategy and planning and entitlement process, including coordination of the consultant team. The approval process addresses density, building heights, transportation, municipal servicing and phasing.",
    role: "Lead Sponsor, Co-Owner and Development Principal",
    scale: "Approximately 1,420 residential units across seven buildings",
    status: "Planning and entitlement process underway",
    image: "/assets/project-townhomes.png",
  },
  {
    location: "Halton Hills, Greater Toronto Area",
    title: "Strategic Development Site",
    description: "Strategic employment and commercial development",
    details:
      "Approximately 47-acre employment and commercial site near Highway 401, with more than 1,000 feet of frontage and municipal services. Acquired as a large-scale land investment, the property is being positioned for employment and commercial uses, including industrial, warehouse and logistics uses. Advancement has included environmental investigation, technical studies and coordination with government and regulatory authorities.",
    role: "Lead Sponsor, Co-Owner and Development Principal",
    scale: "Approximately 47 acres with more than 1,000 feet of frontage",
    status: "Currently being marketed",
    image: "/assets/project-strategic.png",
  },
  {
    location: "Phoenix, Arizona",
    title: "Urban Build-to-Rent Community",
    description: "Class A Build-to-Rent",
    details:
      "A 56-unit Class A build-to-rent infill community in North Central Phoenix, developed on vacant land near light rail, employment areas and major transportation routes. The gated community offers contemporary rental homes of approximately 1,840 square feet, each with an attached two-car garage. Ronny oversaw acquisition, design, capitalization, construction, leasing and disposition.",
    role: "Co-Sponsor and Capital Structuring Principal",
    scale: "56 rental homes",
    status: "Sold",
    image: "/assets/project-urban.png",
  },
  {
    location: "Scottsdale, Arizona",
    title: "Build-to-Rent Townhome Community",
    description: "Class A Build-to-Rent",
    details:
      "A 16-unit Class A build-to-rent townhome community in Downtown Scottsdale, created from an existing church site. The homes feature private garages and three floor plans. The community was fully leased and sold to a family office for long-term ownership. Ronny oversaw acquisition, design coordination, capitalization, marketing, lease-up and disposition.",
    role: "Co-Sponsor and Capital Structuring Principal",
    scale: "16 townhome units",
    status: "Sold",
    image: "/assets/project-transit.png",
  },
  {
    location: "Davenport, Greater Orlando Area",
    title: "Ground-Up-Self-Storage Development",
    description: "Climate-controlled self-storage facility",
    details:
      "A 875-unit climate-controlled self-storage facility developed as part of a larger mixed-use site that also includes a 370-unit multifamily community and approximately 100 homes. Construction was completed in September 2025. Ronny’s role included ownership strategy, capitalization, development and construction oversight, market engagement and disposition strategy.",
    role: "Co-Sponsor and Investment Principal",
    scale: "875 units",
    status: "Currently marketed for sale",
    image: "/assets/project-self-storage.png",
  },
];

function Button({
  children,
  to,
  light = false,
  outline = false,
}: {
  children: React.ReactNode;
  to: string;
  light?: boolean;
  outline?: boolean;
}) {
  return (
    <Link
      className={`pill ${outline ? "pill-outline" : "pill-filled"} ${light ? "pill-light" : ""}`}
      to={to}
    >
      {children}
    </Link>
  );
}

function ProjectCard({ project }: { project: Project }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const detailsId = `project-details-${project.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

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
        <button
          aria-controls={detailsId}
          aria-expanded={isExpanded}
          className={`detail-link ${isExpanded ? "is-expanded" : ""}`}
          onClick={() => setIsExpanded((expanded) => !expanded)}
          type="button"
        >
          {isExpanded ? "Show less" : "View project details"}
          <img src="/assets/0da08.svg" alt="" />
        </button>
        <div
          aria-hidden={!isExpanded}
          className={`project-details ${isExpanded ? "is-expanded" : ""}`}
          id={detailsId}
        >
          <div className="project-details-inner">
            <p>{project.details}</p>
            <p className="project-role">Role: {project.role}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function ProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="site-shell page-projects">
      <SiteHeader />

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
              <Button to="/submit-an-opportunity">Submit an opportunity</Button>
              <Button light outline to="/what-we-do">Explore what we do</Button>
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
          <Button outline to="/contact">Contact Crestmark</Button>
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
              <ProjectCard key={project.title} project={project} />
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
                <Button to="/submit-an-opportunity">Submit an opportunity</Button>
                <Button outline to="/contact">Contact Crestmark</Button>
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
            <Link to="/about">About</Link>
            <Link to="/what-we-do">What We Do</Link>
            <Link to="/projects">Projects</Link>
          </div>
          <div>
            <h3>Connect</h3>
            <Link to="/partnerships">Partner With Us</Link>
            <Link to="/contact">Contact</Link>
            <Link to="/submit-an-opportunity">Submit an Opportunity</Link>
          </div>
          <div>
            <h3>Legal</h3>
            <a href="#footer">Legal Disclaimer</a>
            <a href="#footer">Privacy Policy</a>
            <a href="#footer">Terms of Use</a>
          </div>
        </div>
        <div className="copyright">© 2026 Crestmark Ventures. All rights reserved.</div>
      </footer>

    </div>
  );
}
