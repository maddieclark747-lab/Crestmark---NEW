import "./privacy-policy.css";

import SiteHeader from "../components/SiteHeader";

const sections = [
  {
    title: "Information We Collect",
    content: (
      <>
        <p>We may collect information that you provide directly to us, including:</p>
        <ul>
          <li>your name, company or organization;</li>
          <li>email address and telephone number;</li>
          <li>professional or business information;</li>
          <li>information regarding a property, project, investment or partnership opportunity;</li>
          <li>property location, ownership, development status, proposed transaction terms and related details;</li>
          <li>documents, plans, photographs, financial information and other materials you choose to provide;</li>
          <li>communications, inquiries and correspondence with Crestmark; and</li>
          <li>other information you voluntarily submit through the website or directly to members of our team.</li>
        </ul>
        <p>We may also automatically collect certain information when you visit our website, such as your IP address, browser type, device information, operating system, referring website, pages visited, approximate location derived from IP address and information regarding how you interact with the website.</p>
      </>
    ),
  },
  {
    title: "Cookies and Similar Technologies",
    content: (
      <>
        <p>Our website may use cookies, analytics tools and similar technologies to operate the website, understand how visitors use it, improve performance and evaluate website traffic.</p>
        <p>These technologies may include services provided by third parties such as website hosting providers, analytics providers and other technology service providers.</p>
        <p>Where required by applicable law, visitors may be provided with the ability to manage or decline certain non-essential cookies or tracking technologies.</p>
        <p>Crestmark may modify the analytics or technology services used on the website from time to time.</p>
      </>
    ),
  },
  {
    title: "How We Use Information",
    content: (
      <>
        <p>Crestmark may use information collected through the website or provided directly to us to:</p>
        <ul>
          <li>respond to inquiries and communications;</li>
          <li>evaluate real estate, development, investment and partnership opportunities;</li>
          <li>communicate with property owners, brokers, developers, operators, investment partners, consultants and other business contacts;</li>
          <li>conduct preliminary underwriting, due diligence and transaction evaluation;</li>
          <li>review documents and information submitted in connection with an opportunity;</li>
          <li>arrange follow-up discussions and request additional information;</li>
          <li>develop, structure and evaluate potential transactions;</li>
          <li>operate, maintain and improve our website;</li>
          <li>understand website usage and performance;</li>
          <li>protect our business, systems and website from misuse, fraud or security threats;</li>
          <li>comply with legal, regulatory and contractual obligations; and</li>
          <li>establish, exercise or defend legal rights.</li>
        </ul>
        <p>We do not currently use information submitted through the website to enroll visitors automatically in newsletters or general marketing lists.</p>
      </>
    ),
  },
  {
    title: "How We Share Information",
    content: (
      <>
        <p>Crestmark may disclose information where reasonably necessary for our business activities, including to:</p>
        <ul>
          <li>our directors, officers, employees and affiliated entities;</li>
          <li>professional advisers, including legal counsel, accountants and financial advisers;</li>
          <li>brokers, consultants, engineers, planners, architects and other real estate professionals;</li>
          <li>lenders, financing sources and potential capital partners;</li>
          <li>developers, operators, joint-venture partners and other transaction participants;</li>
          <li>website hosting, information technology, analytics, document-storage and other service providers; and</li>
          <li>governmental, regulatory or legal authorities where required by law or reasonably necessary to protect our rights or interests.</li>
        </ul>
        <p>Information may also be disclosed in connection with a potential financing, corporate transaction, reorganization, merger, acquisition, sale of assets or similar transaction involving Crestmark or one of its affiliates.</p>
        <p>Crestmark does not sell personal information to third parties for monetary consideration.</p>
        <p>Depending on the technologies used on the website and applicable law, certain disclosures associated with analytics, advertising or tracking technologies may be considered "sharing," "targeted advertising" or a similar concept under certain privacy laws. Where applicable, Crestmark will provide any legally required choices or mechanisms relating to those activities.</p>
      </>
    ),
  },
  {
    title: "Opportunity Submissions and Confidential Information",
    content: (
      <>
        <p>Information submitted through the website may be reviewed and stored by Crestmark and may be shared internally or with appropriate advisers, consultants, financing sources or other parties where reasonably necessary to evaluate the opportunity.</p>
        <p>Although Crestmark handles submitted information with discretion, submitting information through the website does not, by itself, create a confidential, fiduciary, advisory or other special relationship between Crestmark and the submitting party.</p>
        <p>Visitors should not submit highly sensitive, proprietary or confidential information through the website unless appropriate confidentiality arrangements have first been established.</p>
        <p>Submission of an opportunity does not obligate Crestmark to review, pursue, finance, acquire, invest in or otherwise participate in any transaction.</p>
      </>
    ),
  },
  {
    title: "Service Providers and Data Storage",
    content: (
      <>
        <p>Crestmark may use third-party service providers to host the website, process forms, store documents, maintain business records, provide email and communications services, perform analytics and support other business functions.</p>
        <p>Information may therefore be stored in or transmitted through systems operated by Crestmark or its service providers.</p>
        <p>These providers may process information on Crestmark's behalf in accordance with their contractual obligations and applicable law.</p>
      </>
    ),
  },
  {
    title: "Data Retention",
    content: (
      <>
        <p>Crestmark retains personal information for as long as reasonably necessary for the purposes for which it was collected, including evaluating opportunities, maintaining business records, managing relationships, complying with legal or contractual requirements and protecting Crestmark's legitimate business interests.</p>
        <p>Retention periods may vary depending on the nature of the information, the relationship with the individual or organization, and applicable legal requirements.</p>
      </>
    ),
  },
  {
    title: "Information Security",
    content: (
      <>
        <p>Crestmark uses reasonable administrative, technical and organizational measures designed to protect personal information against unauthorized access, loss, misuse, alteration or disclosure.</p>
        <p>No method of transmission over the internet or method of electronic storage is completely secure, and Crestmark cannot guarantee the absolute security of information transmitted through the website or stored electronically.</p>
      </>
    ),
  },
  {
    title: "Privacy Rights",
    content: (
      <>
        <p>Depending on where you reside and applicable law, you may have certain rights regarding your personal information, which may include the right to request access to, correction of, deletion of or information concerning the use or disclosure of your personal information.</p>
        <p>Certain jurisdictions may also provide rights relating to data portability, restriction of processing, targeted advertising, profiling or the sale or sharing of personal information.</p>
        <p>These rights are subject to applicable legal exceptions and may not apply in every circumstance.</p>
        <p>Requests regarding personal information may be submitted to:</p>
        <p className="privacy-policy__email-line"><strong>Email: </strong><a href="mailto:info@crestmarkventures.com">info@crestmarkventures.com</a></p>
        <p>Crestmark may take reasonable steps to verify the identity and authority of an individual making a privacy request before responding.</p>
      </>
    ),
  },
  {
    title: "International and Cross-Border Processing",
    content: (
      <>
        <p>Crestmark operates in the United States and may work with individuals, organizations and service providers located in the United States, Canada and other jurisdictions.</p>
        <p>As a result, personal information may be processed or stored outside the jurisdiction in which it was originally collected. The privacy and data-protection laws of those jurisdictions may differ from those of your home jurisdiction.</p>
        <p>Where required by applicable law, Crestmark will take reasonable measures relating to cross-border processing of personal information.</p>
      </>
    ),
  },
  {
    title: "Third-Party Websites",
    content: (
      <>
        <p>Our website may contain links to websites or services operated by third parties.</p>
        <p>Crestmark is not responsible for the privacy practices, security, accuracy or content of third-party websites. Visitors should review the privacy policies and terms applicable to any third-party website they choose to access.</p>
      </>
    ),
  },
  {
    title: "Changes to This Privacy Policy",
    content: (
      <>
        <p>Crestmark may update this Privacy Policy periodically to reflect changes in our business practices, technology, legal requirements or website functionality.</p>
        <p>The updated Privacy Policy will be posted on this website with a revised effective date. Continued use of the website following publication of an updated Privacy Policy constitutes acknowledgement of the revised policy.</p>
      </>
    ),
  },
  {
    title: "Contact Us",
    content: (
      <>
        <p>Questions regarding this Privacy Policy or Crestmark's handling of personal information may be directed to:</p>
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

export default function PrivacyPolicyPage() {
  return (
    <div className="privacy-policy-page">
      <SiteHeader />
      <main>
        <section className="privacy-policy__intro" id="top">
          <div className="privacy-policy__shell">
            <p className="privacy-policy__kicker">Crestmark Ventures LLC</p>
            <h1>Privacy Policy</h1>
            <p className="privacy-policy__effective">Effective Date: September 16, 2026</p>
            <div className="privacy-policy__lead">
              <p>Crestmark Ventures LLC ("Crestmark," "we," "us" or "our") respects the privacy of visitors to our website and individuals who communicate with us regarding real estate development, investment, partnership and other business opportunities.</p>
              <p>This Privacy Policy explains how we collect, use, disclose and protect personal information obtained through our website, communications with us and related business interactions.</p>
              <p>By using this website or providing information to Crestmark, you acknowledge the practices described in this Privacy Policy.</p>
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
