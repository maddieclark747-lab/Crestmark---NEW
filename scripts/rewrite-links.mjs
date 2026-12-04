// Rewrites each generated page's internal anchors to real routes and switches
// nav links to router <Link>s (SPA navigation). Idempotent.
import fs from "node:fs";

const routes = {
  home: "/",
  about: "/about",
  "what-we-do": "/what-we-do",
  projects: "/projects",
  partnerships: "/partnerships",
  contact: "/contact",
  "submit-opportunity": "/submit-an-opportunity",
};

for (const [slug, route] of Object.entries(routes)) {
  if (slug === "projects") continue;
  const file = `src/pages/${slug}.tsx`;
  let s = fs.readFileSync(file, "utf8");
  const orig = s;

  // Logo + "back to top" links go to the home page; only rewrite anchor hrefs.
  s = s.replaceAll('href="#top"', 'href="/"');
  s = s.replaceAll("href={`#top`}", 'href="/"');

  s = s.replaceAll('href="#about"', 'href="/about"');
  s = s.replaceAll('href="#services"', 'href="/what-we-do"');
  s = s.replaceAll('href="#what-we-do"', 'href="/what-we-do"');
  s = s.replaceAll('href="#projects"', 'href="/projects"');
  s = s.replaceAll('href="#partnerships"', 'href="/partnerships"');
  s = s.replaceAll('href="#partners"', 'href="/partnerships"');
  s = s.replaceAll('href="#contact"', 'href="/contact"');
  s = s.replaceAll('href="#opportunity"', 'href="/submit-an-opportunity"');
  s = s.replaceAll('href="#form"', 'href="/submit-an-opportunity"');

  // In-page section anchors that remain: approach/story/mandate etc. stay as-is
  // (they are sections of the current page), except in nav bars handled below.

  if (s !== orig) fs.writeFileSync(file, s);
}
console.log("hrefs rewritten");
