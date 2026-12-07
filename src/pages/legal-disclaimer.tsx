import "./privacy-policy.css";

import SiteHeader from "../components/SiteHeader";

const sections = [
  {
    title: "General Information Only",
    content: (
      <>
        <p>Information on this website is intended to provide a general overview of Crestmark, its areas of focus, capabilities, experience and real estate activities.</p>
        <p>Nothing on this website constitutes a binding offer, commitment, representation or agreement by Crestmark regarding any property, project, investment, financing, partnership or transaction.</p>
        <p>Any transaction involving Crestmark will be subject to independent evaluation, due diligence, approvals, financing considerations, negotiation and definitive written agreements.</p>
      </>
    ),
  },
  {
    title: "No Securities Offering or Solicitation",
    content: (
      <>
        <p>Nothing on this website constitutes or should be interpreted as an offer to sell, solicitation of an offer to purchase, or recommendation regarding any security or investment product.</p>
        <p>No investment opportunity is being offered through this website.</p>
        <p>Any investment or transaction involving Crestmark or its affiliates will be evaluated and documented separately and will be governed by the applicable definitive agreements.</p>
      </>
    ),
  },
  {
    title: "No Professional Advice",
    content: (
      <>
        <p>Information provided on this website does not constitute investment, financial, legal, tax, accounting, planning, engineering or other professional advice.</p>
        <p>Visitors should conduct their own investigation and obtain appropriate independent professional advice before making decisions regarding any property, investment or transaction.</p>
      </>
    ),
  },
  {
    title: "Projects and Leadership Experience",
    content: (
      <>
        <p>Projects and transactions described on this website may include:</p>
        <ul>
          <li>current Crestmark initiatives;</li>
          <li>projects undertaken by members of Crestmark's executive leadership;</li>
          <li>projects undertaken through other organizations, partnerships or affiliated entities; and</li>
          <li>completed, ongoing or proposed transactions.</li>
        </ul>
        <p>Prior projects attributed to members of Crestmark's executive leadership were not necessarily undertaken by Crestmark Ventures LLC.</p>
        <p>References to prior experience are intended to demonstrate the experience and capabilities of Crestmark's leadership and should not be interpreted as representing Crestmark's own historical operating record where that is not the case.</p>
      </>
    ),
  },
  {
    title: "Current Projects and Opportunities",
    content: (
      <>
        <p>References to current projects, initiatives or opportunities reflect Crestmark's activities or expectations as of the date the information is published.</p>
        <p>Real estate transactions and development projects are subject to numerous contingencies, including due diligence, entitlement and governmental approvals, financing, market conditions, construction costs, third-party agreements and other factors.</p>
        <p>Accordingly, proposed acquisitions, development programs, project sizes, uses, timing, strategies and anticipated outcomes may change, and a referenced opportunity may not ultimately proceed.</p>
      </>
    ),
  },
  {
    title: "No Guarantee of Performance",
    content: (
      <>
        <p>Real estate development and investment involve risks and uncertainties.</p>
        <p>Past performance, prior project outcomes and historical experience are not guarantees of future results.</p>
        <p>Any information regarding prior transactions, asset performance, development outcomes, valuations or investment results is provided solely for general informational purposes and should not be interpreted as a representation that similar results will be achieved in the future.</p>
      </>
    ),
  },
  {
    title: "Forward-Looking Information",
    content: (
      <>
        <p>Certain statements on this website may reflect expectations, objectives, plans, strategies or other forward-looking information.</p>
        <p>These statements are inherently subject to risks, uncertainties and changing circumstances. Actual outcomes may differ materially from those contemplated or described.</p>
        <p>Crestmark undertakes no obligation to update forward-looking information except as required by applicable law.</p>
      </>
    ),
  },
  {
    title: "Capital and Financing",
    content: (
      <>
        <p>References to Crestmark's capital, capitalization capabilities, financing relationships or ability to structure transactions are general descriptions of Crestmark's business capabilities.</p>
        <p>They do not constitute a commitment by Crestmark, any affiliate, lender, investor or other capital source to provide equity, debt or other financing for any particular transaction.</p>
        <p>All capital commitments and financing arrangements are subject to separate evaluation, approval and documentation.</p>
      </>
    ),
  },
  {
    title: "Third-Party Information",
    content: (
      <>
        <p>Certain information appearing on the website may be derived from third-party sources, public records, market data, consultants, brokers, operators or other sources believed to be reliable.</p>
        <p>Crestmark does not guarantee the accuracy or completeness of third-party information and may not have independently verified all such information.</p>
      </>
    ),
  },
  {
    title: "Photographs, Plans and Renderings",
    content: (
      <>
        <p>Photographs, site plans, renderings, maps, illustrations and other visual materials appearing on the website may be provided for informational or illustrative purposes.</p>
        <p>They may depict projects undertaken by Crestmark's leadership through other organizations or partnerships and should not necessarily be interpreted as current Crestmark-owned projects.</p>
        <p>Conceptual plans, renderings and development programs are subject to change.</p>
      </>
    ),
  },
  {
    title: "Opportunity Submissions",
    content: (
      <>
        <p>Submitting information regarding a property, project or potential transaction does not create an obligation on the part of Crestmark to pursue, finance, acquire or otherwise participate in the opportunity.</p>
        <p>It also does not create a confidential, fiduciary, advisory, partnership, joint-venture, brokerage or other relationship unless separately agreed to in writing.</p>
        <p>Additional terms applicable to opportunity submissions are contained in Crestmark's <a href="/terms-of-use">Terms of Use</a> and <a href="/privacy-policy">Privacy Policy</a>.</p>
      </>
    ),
  },
  {
    title: "Contact",
    content: (
      <>
        <p>Questions regarding this Legal Disclaimer may be directed to:</p>
        <address>
          <strong>Crestmark Ventures LLC</strong>
          <strong>A Delaware limited liability company</strong>
          <strong>Email: <a href="mailto:info@crestmarkventures.com">info@crestmarkventures.com</a></strong>
        </address>
      </>
    ),
  },
];

function FooterColumn({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div className="privacy-policy__footer-column">
      <div className="privacy-policy__eyebrow">{title}</div>
      {links.map(([label, href]) => (
        <a href={href} key={label}>{label}</a>
      ))}
    </div>
  );
}

export default function LegalDisclaimerPage() {
  return (
    <div className="privacy-policy-page legal-disclaimer-page">
      <SiteHeader />
      <main>
        <section className="privacy-policy__intro" id="top">
          <div className="privacy-policy__shell">
            <p className="privacy-policy__kicker">Crestmark Ventures LLC</p>
            <h1>Legal Disclaimer</h1>
            <p className="privacy-policy__effective">Effective Date: September 16, 2026</p>
            <div className="privacy-policy__lead">
              <p>The information contained on this website is provided by Crestmark Ventures LLC, a Delaware limited liability company ("Crestmark"), for general informational and business purposes only.</p>
            </div>
          </div>
        </section>

        <div className="privacy-policy__shell privacy-policy__content">
          {sections.map((section, index) => (
            <section className="privacy-policy__section" key={section.title}>
              <h2>{index + 1}. {section.title}</h2>
              <div className="privacy-policy__body">{section.content}</div>
            </section>
          ))}
        </div>
      </main>

      <footer className="privacy-policy__footer" id="footer">
        <div className="privacy-policy__footer-grid privacy-policy__shell">
          <div className="privacy-policy__footer-brand">
            <a href="/" aria-label="Crestmark Ventures home">
              <img src="/assets/7f617.svg" alt="Crestmark Ventures" />
            </a>
            <p>Land development and real estate investment across U.S. growth markets.</p>
          </div>
          <FooterColumn title="Company" links={[["About", "/about"], ["What We Do", "/what-we-do"], ["Projects", "/projects"]]} />
          <FooterColumn title="Connect" links={[["Partner With Us", "/partnerships"], ["Contact", "/contact"], ["Submit an Opportunity", "/submit-an-opportunity"]]} />
          <FooterColumn title="Legal" links={[["Legal Disclaimer", "/legal-disclaimer"], ["Privacy Policy", "/privacy-policy"], ["Terms of Use", "/terms-of-use"]]} />
        </div>
        <div className="privacy-policy__footer-bottom">© 2026 Crestmark Ventures. All rights reserved.</div>
      </footer>
    </div>
  );
}
