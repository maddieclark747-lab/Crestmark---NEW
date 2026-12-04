import "./submit-opportunity.css";

import { useRef, useState, type DragEvent, type FormEvent } from "react";

const navItems = ["About", "What We Do", "Projects", "Partner With Us", "Contact"];

type FieldProps = {
  label: string;
  name: string;
  required?: boolean;
  placeholder?: string;
  type?: string;
};

function Field({ label, name, required, placeholder, type = "text" }: FieldProps) {
  return (
    <label className="field">
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      <input name={name} required={required} placeholder={placeholder} type={type} />
    </label>
  );
}

function SelectField({
  label,
  name,
  required,
  options,
}: {
  label: string;
  name: string;
  required?: boolean;
  options: string[];
}) {
  return (
    <label className="field">
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      <select defaultValue="" name={name} required={required}>
        <option disabled value="">
          Select an option
        </option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </label>
  );
}

function TextAreaField({
  label,
  name,
  required,
  help,
}: {
  label: string;
  name: string;
  required?: boolean;
  help: string;
}) {
  return (
    <label className="field field-wide">
      <span>
        {label}
        {required && <b> *</b>}
      </span>
      <textarea name={name} required={required} />
      <small>{help}</small>
    </label>
  );
}

function AppButton({
  children,
  className = "",
  type = "button",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}) {
  return (
    <button className={`pill ${className}`} onClick={onClick} type={type}>
      {children}
    </button>
  );
}

function scrollToSection(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function SubmitOpportunityPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  function addFiles(incoming: FileList | null) {
    if (!incoming) return;
    setFiles(Array.from(incoming).filter((file) => file.size <= 10 * 1024 * 1024));
  }

  function handleDrop(event: DragEvent<HTMLButtonElement>) {
    event.preventDefault();
    addFiles(event.dataTransfer.files);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    event.currentTarget.reset();
    setFiles([]);
    requestAnimationFrame(() =>
      document.getElementById("submission-status")?.scrollIntoView({ behavior: "smooth", block: "center" }),
    );
  }

  return (
    <div className="site-shell page-submit-opportunity">
      <header className="nav-bar">
        <button aria-label="Crestmark Ventures home" className="logo-button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <img alt="Crestmark Ventures" className="nav-logo" src="/assets/submit-opportunity/c237b.svg" />
        </button>
        <nav aria-label="Main navigation" className={menuOpen ? "main-nav is-open" : "main-nav"}>
          {navItems.map((item) => (
            <button
              key={item}
              onClick={() => {
                setMenuOpen(false);
                scrollToSection(item === "Contact" ? "contact" : "opportunity");
              }}
            >
              {item}
            </button>
          ))}
          <AppButton className="nav-cta" onClick={() => scrollToSection("form")}>
            Submit an Opportunity
          </AppButton>
        </nav>
        <button
          aria-expanded={menuOpen}
          aria-label="Toggle navigation"
          className="menu-button"
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <main>
        <section className="hero">
          <img alt="A business meeting about a new opportunity" className="hero-image" src="/assets/submit-opportunity/fac85.png" />
          <div className="hero-overlay" />
          <div className="hero-content">
            <div>
              <h1>
                Let’s Explore
                <br />
                the Opportunity
              </h1>
              <p>
                Crestmark invites property owners, brokers, developers, operators and investment partners to share
                opportunities that may benefit from experienced leadership, capital and execution capabilities.
              </p>
            </div>
            <div className="hero-actions">
              <AppButton onClick={() => scrollToSection("contact")}>Contact Crestmark</AppButton>
              <AppButton className="pill-outline" onClick={() => scrollToSection("form")}>
                Partner With Us
              </AppButton>
            </div>
          </div>
        </section>

        <div className="page-content" id="opportunity">
          <section className="form-section" id="form">
            <div className="section-intro">
              <h2>Start the Conversation</h2>
              <p>Provide the information currently available. Fields marked with an asterisk are required.</p>
            </div>

            <form className="opportunity-form" onSubmit={handleSubmit}>
              <fieldset>
                <legend>Contact Information</legend>
                <div className="form-grid">
                  <Field label="Full Name" name="fullName" required />
                  <Field label="Company or Organization" name="company" />
                  <Field label="Email Address" name="email" required type="email" />
                  <Field label="Phone Number" name="phone" type="tel" />
                  <SelectField
                    label="Your Relationship to the Opportunity"
                    name="relationship"
                    options={["Property owner", "Broker", "Developer", "Operator", "Investment partner", "Other"]}
                    required
                  />
                </div>
              </fieldset>

              <fieldset className="divided">
                <legend>Opportunity Information</legend>
                <div className="form-grid">
                  <SelectField
                    label="Opportunity Type"
                    name="opportunityType"
                    options={["Land development", "Real estate investment", "Joint venture", "Operating partnership", "Other"]}
                    required
                  />
                  <Field label="City and State" name="location" required />
                  <Field label="Property Address" name="address" />
                  <Field
                    label="Property or Project Size"
                    name="size"
                    placeholder="Acreage, building area, unit count or other relevant measure"
                  />
                  <Field label="Property Type" name="propertyType" />
                </div>
                <div className="textarea-stack">
                  <TextAreaField
                    help="Please describe the property, proposed transaction or partnership and where you see the potential to create value."
                    label="Brief Description"
                    name="description"
                    required
                  />
                  <TextAreaField
                    help="Available information regarding ownership, zoning, entitlements, approvals, environmental matters, operations or development status."
                    label="Current Status"
                    name="status"
                  />
                  <TextAreaField
                    help="Please provide this information where available."
                    label="Asking Price, Proposed Terms and Timing"
                    name="terms"
                  />
                </div>
              </fieldset>

              <fieldset className="divided supporting">
                <legend>Supporting Materials</legend>
                <input
                  ref={fileInput}
                  accept=".pdf,.docx,.xlsx,.jpg,.jpeg,.png"
                  hidden
                  multiple
                  onChange={(event) => addFiles(event.target.files)}
                  type="file"
                />
                <button
                  className="upload-zone"
                  onClick={() => fileInput.current?.click()}
                  onDragOver={(event) => event.preventDefault()}
                  onDrop={handleDrop}
                  type="button"
                >
                  <img alt="" src="/assets/submit-opportunity/0538c.svg" />
                  <strong>{files.length ? `${files.length} document${files.length === 1 ? "" : "s"} selected` : "Upload Available Documents"}</strong>
                  <span>
                    Surveys, plans, offering materials, financial information, photographs, reports or other relevant
                    documents. PDF, DOCX, XLSX, JPG and PNG up to 10 MB each.
                  </span>
                </button>
                {files.length > 0 && (
                  <ul className="file-list">
                    {files.map((file) => (
                      <li key={`${file.name}-${file.lastModified}`}>
                        {file.name}
                        <button onClick={() => setFiles((current) => current.filter((item) => item !== file))} type="button">
                          Remove
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
                <p className="fine-print">
                  Please do not upload highly sensitive, proprietary or confidential information before appropriate
                  confidentiality arrangements have been established.
                </p>
              </fieldset>

              <fieldset className="acknowledgements">
                <legend>Acknowledgements</legend>
                <label className="check-row">
                  <input required type="checkbox" />
                  <span>I confirm that I am authorized to provide the information and materials included with this submission.</span>
                </label>
                <label className="check-row">
                  <input required type="checkbox" />
                  <span>
                    I consent to Crestmark contacting me regarding this opportunity and handling my personal information
                    in accordance with its Privacy Policy.
                  </span>
                </label>
                <AppButton type="submit">Submit Opportunity</AppButton>
                <p aria-live="polite" className={submitted ? "submission-status visible" : "submission-status"} id="submission-status">
                  Thank you. Your opportunity has been prepared for review.
                </p>
              </fieldset>
            </form>
          </section>

          <section className="confidentiality">
            <span>Confidentiality</span>
            <div />
            <p>Crestmark handles submitted information with discretion and uses it solely to evaluate and discuss the opportunity presented.</p>
            <p>
              The submission of information through this website does not, by itself, create a confidential relationship
              or other obligation between the parties. Where materials contain particularly sensitive, proprietary or
              non-public information, please contact Crestmark before submitting them so that appropriate confidentiality
              arrangements can be considered.
            </p>
          </section>

          <section className="contact-panel" id="contact">
            <div className="contact-copy">
              <h2>A completed form is not required to begin a conversation.</h2>
              <p>
                Property owners, brokers and prospective partners are welcome to contact Crestmark directly or schedule a
                call to introduce an opportunity.
              </p>
              <div className="contact-links">
                <a href="tel:+18773526670">
                  <img alt="" src="/assets/submit-opportunity/0326a.svg" />
                  1 877-352-6670
                </a>
                <a href="mailto:info@crestmarkventures.com">
                  <img alt="" src="/assets/submit-opportunity/cf645.svg" />
                  info@crestmarkventures.com
                </a>
              </div>
            </div>
            <div className="contact-actions">
              <a className="pill pill-light" href="tel:+18773526670">
                Call Crestmark <img alt="" src="/assets/submit-opportunity/b46f0.svg" />
              </a>
              <a className="pill pill-border" href="mailto:info@crestmarkventures.com">
                Email Crestmark <img alt="" src="/assets/submit-opportunity/c04f0.svg" />
              </a>
            </div>
          </section>
        </div>
      </main>

      <footer>
        <div className="footer-grid">
          <div className="footer-brand">
            <img alt="Crestmark Ventures" src="/assets/submit-opportunity/7f617.svg" />
            <p>Land development and real estate investment across U.S. growth markets.</p>
          </div>
          <div>
            <h3>Company</h3>
            <a href="/about">About</a>
            <a href="/what-we-do">What We Do</a>
            <a href="/projects">Projects</a>
          </div>
          <div>
            <h3>Connect</h3>
            <a href="/partnerships">Partner With Us</a>
            <a href="/contact">Contact</a>
            <a href="/submit-an-opportunity">Submit an Opportunity</a>
          </div>
          <div>
            <h3>Legal</h3>
            <a href="#confidentiality">Legal Disclaimer</a>
            <a href="#confidentiality">Privacy Policy</a>
            <a href="#confidentiality">Terms of Use</a>
          </div>
        </div>
        <div className="copyright">© 2026 Crestmark Ventures. All rights reserved.</div>
      </footer>
    </div>
  );
}
