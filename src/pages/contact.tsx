import "./contact.css";

import { FormEvent, useState } from "react";

import { Link } from "react-router-dom";

import SiteHeader from "../components/SiteHeader";
import { submitForm } from "../lib/submissions";

const assetPath = "/assets/contact";

const footerRoute = (link: string) =>
  ({
    "About": "/about",
    "What We Do": "/what-we-do",
    "Projects": "/projects",
    "Partner With Us": "/partnerships",
    "Contact": "/contact",
    "Submit an Opportunity": "/submit-an-opportunity",
    "Legal Disclaimer": "/legal-disclaimer",
    "Privacy Policy": "/privacy-policy",
    "Terms of Use": "/terms-of-use",
  })[link] ?? "#top";

const footerColumns = [
  { title: "Company", links: ["About", "What We Do", "Projects"] },
  {
    title: "Connect",
    links: ["Partner With Us", "Contact", "Submit an Opportunity"],
  },
  {
    title: "Legal",
    links: ["Legal Disclaimer", "Privacy Policy", "Terms of Use"],
  },
];

function scrollToContact() {
  document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero-shade" />
      <div className="hero-content">
        <div>
          <h1>Start a Conversation</h1>
          <p>
            Crestmark welcomes inquiries from a diverse range of real estate professionals and. Tell
            us about yourself and how we can work together.{" "}
          </p>
        </div>
        <div className="hero-actions">
          <button className="pill pill-gold" type="button" onClick={() => (window.location.href = "/submit-an-opportunity")}>
            Submit an Opportunity
          </button>
          <a className="pill pill-outline-light" href="/what-we-do">
            explore what we do{" "}
          </a>
        </div>
      </div>
    </section>
  );
}

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    const data = new FormData(form);
    setStatus("sending");
    try {
      await submitForm("contact", {
        name: String(data.get("name") ?? ""),
        organization: String(data.get("organization") ?? ""),
        email: String(data.get("email") ?? ""),
        phone: String(data.get("phone") ?? ""),
        subject: String(data.get("subject") ?? ""),
        message: String(data.get("message") ?? ""),
        consent: Boolean(data.get("consent")),
      });
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <p className="eyebrow">General Inquiry Form</p>
      <div className="field-grid">
        <label>
          <span>
            Full Name <b>*</b>
          </span>
          <input name="name" autoComplete="name" required />
        </label>
        <label>
          <span>Company or Organization</span>
          <input name="organization" autoComplete="organization" />
        </label>
        <label>
          <span>
            Email Address <b>*</b>
          </span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label>
          <span>Phone Number</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <label>
        <span>Subject</span>
        <input name="subject" />
      </label>
      <label>
        <span>
          Message <b>*</b>
        </span>
        <textarea name="message" required />
      </label>
      <label className="consent">
        <input name="consent" type="checkbox" required />
        <span>
          I consent to Crestmark contacting me regarding this inquiry and handling my personal
          information in accordance with its Privacy Policy.
        </span>
      </label>
      <div className="form-action">
        <button className="pill pill-gold" disabled={status === "sending"} type="submit">
          {status === "sending" ? "Sending…" : "Send Message"}
        </button>
        {status === "sent" && (
          <p className="success-message" role="status">
            Thank you. Your message has been received.
          </p>
        )}
        {status === "error" && (
          <p className="success-message" role="status">
            Something went wrong sending your message. Please try again or email us directly.
          </p>
        )}
      </div>
    </form>
  );
}

function ContactSection() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-copy">
        <div>
          <h2>Contact Crestmark</h2>
          <p className="intro">
            For general inquiries, professional introductions and other matters, contact Crestmark
            directly or send us a brief message below.
          </p>
        </div>
        <div className="contact-links">
          <a href="tel:+18773526670">
            <img src={`${assetPath}/0326a.svg`} alt="" width="19" height="19" />
            <span>1 877-352-6670</span>
          </a>
          <a href="mailto:info@crestmarkventures.com">
            <img src={`${assetPath}/cf645.svg`} alt="" width="19" height="19" />
            <span>info@crestmarkventures.com</span>
          </a>
        </div>
        <p className="opportunity-copy">
          Property, development and investment opportunities may be submitted through our dedicated
          opportunity page.
        </p>
        <button className="pill pill-outline-dark" type="button" onClick={() => (window.location.href = "/submit-an-opportunity")}>
          Submit an Opportunity
        </button>
      </div>
      <ContactForm />
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" aria-label="Crestmark Ventures home">
            <img
              className="footer-logo"
              src={`${assetPath}/7f617.svg`}
              alt="Crestmark Ventures"
              width="230"
              height="60"
            />
          </Link>
          <p>
            Land development and real estate investment
            <br />
            across U.S. growth markets.
          </p>
        </div>
        {footerColumns.map((column) => (
          <div className="footer-column" key={column.title}>
            <h3>{column.title}</h3>
            <div>
              {column.links.map((link) => (
                <Link key={link} to={footerRoute(link)}>
                  {link}
                </Link>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="copyright">
        <p>© 2026 Crestmark Ventures. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default function ContactPage() {
  return (
    <div className="page page-contact">
      <SiteHeader />
      <main>
        <Hero />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
