// Fixes nav/footer links by visible label text so every page's header and
// footer point at the real routes.
import fs from "node:fs";

const LABEL_ROUTES = {
  "about": "/about",
  "what we do": "/what-we-do",
  "what-we-do": "/what-we-do",
  "projects": "/projects",
  "partner with us": "/partnerships",
  "contact": "/contact",
  "submit an opportunity": "/submit-an-opportunity",
};

const files = ["home", "about", "what-we-do", "partnerships", "contact", "submit-opportunity"];

const labelOf = (t) => t.replace(/\s+/g, " ").trim().toLowerCase();

function fixBlock(block) {
  return block.replace(/<a\b([^>]*)>([\s\S]*?)<\/a>/g, (full, attrs, inner) => {
    const route = LABEL_ROUTES[labelOf(inner)];
    if (!route) return full;
    let newAttrs = attrs;
    if (newAttrs.includes("href=")) {
      newAttrs = newAttrs.replace(/href=\{`[^`]*`\}/, `href="${route}"`);
      newAttrs = newAttrs.replace(/href=\{[^}]*\}/, `href="${route}"`);
      newAttrs = newAttrs.replace(/href="[^"]*"/, `href="${route}"`);
    } else {
      newAttrs = newAttrs.trimEnd() + ` href="${route}"`;
    }
    return `<a${newAttrs}>${inner}</a>`;
  });
}

for (const slug of files) {
  const file = `src/pages/${slug}.tsx`;
  let s = fs.readFileSync(file, "utf8");
  s = s.replace(/<nav\b[\s\S]*?<\/nav>/g, (m) => fixBlock(m));
  s = s.replace(/<footer\b[\s\S]*?<\/footer>/g, (m) => fixBlock(m));
  fs.writeFileSync(file, s);
}
console.log("nav/footer links fixed");
