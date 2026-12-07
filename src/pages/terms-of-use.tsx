import "./privacy-policy.css";

import SiteHeader from "../components/SiteHeader";

const sections = [
  {
    title: "Purpose of the Website",
    content: (
      <>
        <p>This website is provided for general informational and business purposes.</p>
        <p>It describes Crestmark, its areas of focus, experience, investment and development activities, and opportunities to communicate with Crestmark regarding potential real estate transactions, partnerships and other business matters.</p>
        <p>The website does not constitute a binding offer, commitment or agreement by Crestmark with respect to any property, investment, financing, partnership or transaction.</p>
      </>
    ),
  },
  {
    title: "No Offer or Solicitation",
    content: (
      <>
        <p>Nothing on this website constitutes or should be construed as an offer to sell, a solicitation of an offer to purchase, or a recommendation regarding any security, investment product or financial instrument.</p>
        <p>Any investment or transaction involving Crestmark or its affiliates will be considered and documented separately and, where applicable, only through appropriate transaction documents provided to eligible parties.</p>
        <p>No person should rely on this website as the basis for making an investment decision.</p>
      </>
    ),
  },
  {
    title: "No Investment, Legal, Tax or Other Professional Advice",
    content: (
      <>
        <p>Information provided on this website is general in nature and does not constitute investment, financial, legal, accounting, tax, engineering, planning or other professional advice.</p>
        <p>Visitors should obtain independent professional advice appropriate to their circumstances before making decisions regarding any property, investment or transaction.</p>
      </>
    ),
  },
  {
    title: "Website Information",
    content: (
      <>
        <p>Crestmark seeks to provide accurate and useful information, but information on the website may be incomplete, preliminary, outdated or subject to change without notice.</p>
        <p>Descriptions of projects, properties, strategies, markets, development plans, investment activities and prior experience are provided for general informational purposes.</p>
        <p>Project plans, unit counts, development programs, timing, approvals, financial assumptions, investment strategies and other information may change as circumstances evolve.</p>
        <p>Crestmark does not represent or warrant that all information on the website is complete, current or error-free.</p>
      </>
    ),
  },
  {
    title: "Projects and Experience",
    content: (
      <>
        <p>Projects and transactions presented on this website may include:</p>
        <ul>
          <li>current Crestmark initiatives;</li>
          <li>projects or investments undertaken by members of Crestmark's executive leadership;</li>
          <li>projects undertaken through other organizations, partnerships or affiliated entities; and</li>
          <li>completed, ongoing or proposed transactions.</li>
        </ul>
        <p>Where appropriate, the website identifies the relevant role and context.</p>
        <p>The inclusion of a prior project or transaction does not mean that the project was undertaken by Crestmark Ventures LLC, and prior experience should not be interpreted as a guarantee of future results.</p>
      </>
    ),
  },
  {
    title: "Opportunity Submissions",
    content: (
      <>
        <p>The website allows property owners, brokers, developers, operators, investment partners and others to submit information regarding potential opportunities.</p>
        <p>By submitting information or materials, you represent that you are authorized to provide them to Crestmark and that doing so does not violate any agreement, duty or legal obligation owed to another party.</p>
        <p>Submission of an opportunity does not:</p>
        <ul>
          <li>obligate Crestmark to review, pursue, acquire, finance or invest in the opportunity;</li>
          <li>create a partnership, joint venture, agency, fiduciary or advisory relationship;</li>
          <li>create an obligation to negotiate or enter into a transaction;</li>
          <li>create a contractual obligation to respond within any particular period;</li>
          <li>create an exclusive relationship between Crestmark and the submitting party; or</li>
          <li>create any entitlement to a brokerage commission, finder's fee, referral fee or other compensation unless Crestmark has expressly agreed to such compensation in writing.</li>
        </ul>
        <p>Crestmark may independently be evaluating properties, concepts, strategies or opportunities that are similar to information submitted through the website.</p>
      </>
    ),
  },
  {
    title: "Confidential Information",
    content: (
      <>
        <p>Information submitted through the website is handled in accordance with Crestmark's Privacy Policy and the confidentiality language presented on the opportunity-submission page.</p>
        <p>Submission of information through the website does not, by itself, create a confidential relationship or confidentiality obligation.</p>
        <p>Visitors should not submit highly sensitive, proprietary or confidential information unless appropriate confidentiality arrangements have first been established.</p>
        <p>Nothing in these Terms modifies the terms of any separate confidentiality or non-disclosure agreement entered into by Crestmark.</p>
      </>
    ),
  },
  {
    title: "Privacy",
    content: (
      <p>Use of personal information collected through the website is governed by Crestmark's <a href="/privacy-policy">Privacy Policy</a>, which forms part of these Terms by reference.</p>
    ),
  },
  {
    title: "Intellectual Property",
    content: (
      <>
        <p>Unless otherwise indicated, the website and its contents—including text, graphics, logos, design elements, photographs, documents and other materials—are owned by or licensed to Crestmark and are protected by applicable intellectual property laws.</p>
        <p>Visitors may view and use website content for personal, informational and legitimate business purposes.</p>
        <p>Without Crestmark's prior written consent, website content may not be reproduced, distributed, modified, published, commercially exploited or used to create derivative materials, except as permitted by applicable law.</p>
        <p>Nothing on the website grants any license or right to use the name, trademarks, logos or other intellectual property of Crestmark or any third party.</p>
      </>
    ),
  },
  {
    title: "Acceptable Use",
    content: (
      <>
        <p>Visitors may not use the website:</p>
        <ul>
          <li>for unlawful, fraudulent or misleading purposes;</li>
          <li>to interfere with the operation or security of the website;</li>
          <li>to attempt unauthorized access to systems, accounts or information;</li>
          <li>to introduce viruses, malware or other harmful technology;</li>
          <li>to collect information through unauthorized automated means; or</li>
          <li>in a manner that infringes the rights of Crestmark or any third party.</li>
        </ul>
        <p>Crestmark may restrict or terminate access to the website where it reasonably believes the website is being misused.</p>
      </>
    ),
  },
  {
    title: "Third-Party Websites and Services",
    content: (
      <>
        <p>The website may contain links to websites, scheduling platforms, mapping services, document-storage services or other resources operated by third parties.</p>
        <p>These links are provided for convenience only.</p>
        <p>Crestmark does not control and is not responsible for the content, availability, security, privacy practices or terms of third-party websites or services.</p>
        <p>Use of third-party websites and services is subject to the terms and policies of those third parties.</p>
      </>
    ),
  },
  {
    title: "No Guarantee of Results",
    content: (
      <>
        <p>Real estate development and investment involve risks and uncertainties.</p>
        <p>Market conditions, financing availability, interest rates, construction costs, regulatory requirements, approvals, operating performance and other factors may materially affect actual results.</p>
        <p>Any descriptions of strategies, projects, transactions or prior outcomes on this website are illustrative and should not be interpreted as a promise, projection or guarantee of future performance or investment results.</p>
      </>
    ),
  },
  {
    title: "Disclaimer of Warranties",
    content: (
      <>
        <p>To the fullest extent permitted by applicable law, the website and its contents are provided on an "as is" and "as available" basis.</p>
        <p>Crestmark makes no express or implied warranties regarding the website, its availability, its content or the accuracy, completeness, reliability or suitability of any information provided.</p>
        <p>Crestmark does not warrant that the website will be uninterrupted, error-free, secure or free from viruses or other harmful components.</p>
      </>
    ),
  },
  {
    title: "Limitation of Liability",
    content: (
      <>
        <p>To the fullest extent permitted by applicable law, Crestmark Ventures LLC and its affiliates, members, managers, officers, directors, employees, representatives and agents will not be liable for any direct, indirect, incidental, consequential, special, punitive or other damages arising from or relating to:</p>
        <ul>
          <li>access to or use of the website;</li>
          <li>inability to access or use the website;</li>
          <li>reliance on information provided on the website;</li>
          <li>information submitted through the website;</li>
          <li>third-party websites or services; or</li>
          <li>any unauthorized access to or use of information transmitted through the website.</li>
        </ul>
        <p>Nothing in these Terms excludes liability that cannot legally be excluded or limited.</p>
      </>
    ),
  },
  {
    title: "Indemnification",
    content: (
      <p>To the extent permitted by applicable law, you agree to indemnify and hold harmless Crestmark Ventures LLC and its affiliates, members, managers, officers, directors, employees and representatives from claims, liabilities, damages, losses and reasonable costs arising from your misuse of the website, violation of these Terms or submission of materials that infringe the rights of another party.</p>
    ),
  },
  {
    title: "Changes to the Website or These Terms",
    content: (
      <>
        <p>Crestmark may modify, suspend or discontinue any portion of the website at any time without notice.</p>
        <p>Crestmark may also update these Terms of Use from time to time.</p>
        <p>Any revised Terms will be posted on the website with an updated effective date. Continued use of the website after revised Terms are posted constitutes acceptance of the updated Terms.</p>
      </>
    ),
  },
  {
    title: "Governing Law and Jurisdiction",
    content: (
      <>
        <p>These Terms of Use and any dispute arising from the website or these Terms will be governed by the laws of the State of Delaware, without regard to its conflict-of-laws principles.</p>
        <p>To the extent permitted by applicable law, any legal proceeding arising from or relating to the website or these Terms will be brought in the state or federal courts located in Delaware, and you consent to the jurisdiction of those courts.</p>
      </>
    ),
  },
  {
    title: "Severability",
    content: (
      <p>If any provision of these Terms is determined to be invalid or unenforceable, that provision will be enforced to the maximum extent permitted by law, and the remaining provisions will remain in effect.</p>
    ),
  },
  {
    title: "Entire Agreement",
    content: (
      <>
        <p>These Terms of Use, together with the Privacy Policy and any other legal notices expressly incorporated by reference, constitute the agreement governing use of this website.</p>
        <p>They do not replace or modify the terms of any separate written agreement entered into between Crestmark and another party.</p>
      </>
    ),
  },
  {
    title: "Contact",
    content: (
      <>
        <p>Questions regarding these Terms of Use may be directed to:</p>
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

export default function TermsOfUsePage() {
  return (
    <div className="privacy-policy-page terms-of-use-page">
      <SiteHeader />
      <main>
        <section className="privacy-policy__intro" id="top">
          <div className="privacy-policy__shell">
            <p className="privacy-policy__kicker">Crestmark Ventures LLC</p>
            <h1>Terms of Use</h1>
            <p className="privacy-policy__effective">Effective Date: September 16, 2026</p>
            <div className="privacy-policy__lead">
              <p>These Terms of Use govern access to and use of the website operated by Crestmark Ventures LLC, a Delaware limited liability company ("Crestmark," "we," "us" or "our").</p>
              <p>By accessing or using this website, you agree to these Terms of Use. If you do not agree with these Terms, you should not use the website.</p>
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
