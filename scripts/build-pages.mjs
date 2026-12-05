// One-shot integration script: scopes each Figma export's stylesheet under a
// unique page class and rewrites asset paths to per-page folders.
import fs from "node:fs";
import path from "node:path";

const pages = [
  { slug: "home", src: "figma-exports/Homepage NEW", cls: "page-home" },
  { slug: "about", src: "figma-exports/About", cls: "page-about" },
  { slug: "what-we-do", src: "figma-exports/What we do", cls: "page-what-we-do" },
  { slug: "partnerships", src: "figma-exports/Partnerships", cls: "page-partnerships" },
  { slug: "contact", src: "figma-exports/Contact", cls: "page-contact" },
  { slug: "submit-opportunity", src: "figma-exports/Submit an opportunity", cls: "page-submit-opportunity" },
];

function scopeCss(css, scope) {
  let out = "";
  let i = 0;
  const len = css.length;
  while (i < len) {
    const braceStart = css.indexOf("{", i);
    if (braceStart === -1) {
      out += css.slice(i);
      break;
    }
    let depth = 1;
    let j = braceStart + 1;
    while (j < len && depth > 0) {
      if (css[j] === "{") depth++;
      else if (css[j] === "}") depth--;
      j++;
    }
    const rawSelector = css.slice(i, braceStart);
    const sel = rawSelector.trim();
    if (sel.startsWith("/*")) {
      // Preamble containing comments: copy verbatim, braces inside comments included.
      const commentEnd = css.indexOf("*/", i);
      if (commentEnd !== -1 && commentEnd < braceStart) {
        out += css.slice(i, commentEnd + 2);
        i = commentEnd + 2;
        continue;
      }
    }
    const body = css.slice(braceStart + 1, j - 1);
    if (sel.startsWith("@")) {
      if (/^@(media|supports|layer|container|scope)\b/.test(sel)) {
        out += rawSelector + "{" + scopeCss(body, scope) + "}";
      } else {
        out += rawSelector + "{" + body + "}";
      }
    } else {
      const scoped = sel
        .split(",")
        .map((part) => {
          let p = part.trim();
          if (!p) return p;
          if (p === ":root" || p === "html" || p === "body") return scope;
          if (p === "*") return `${scope}, ${scope} *`;
          if (/^(html|body)\b/.test(p)) return scope + p.replace(/^(html|body)/, "");
          return `${scope} ${p}`;
        })
        .join(", ");
      out += " " + scoped + " {" + body + "}";
    }
    i = j;
  }
  return out;
}

function stripFontFaces(css) {
  return css.replace(/@font-face\s*\{[^}]*\}\s*/g, "");
}

fs.mkdirSync("src/pages", { recursive: true });

for (const page of pages) {
  const rawCss = fs.readFileSync(path.join(page.src, "src/index.css"), "utf8");
  let css = rawCss.replace(/@import\s+["']tailwindcss["'];?/g, "");
  css = css.replace(/url\(("?)\/fonts\/DM_Sans-Regular\.woff2\1\)/g, 'url($1/fonts/DM_Sans-Regular.woff2$1)');
  css = css.replace(/url\(("?)\/assets\//g, "url($1/assets/" + page.slug + "/");
  css = stripFontFaces(css);
  css = scopeCss(css, "." + page.cls);
  fs.writeFileSync(`src/pages/${page.slug}.css`, `/* ${page.slug} — scoped from Figma export, do not merge with other pages */\n` + css.trim() + "\n");

  if (process.argv.includes("--css-only")) continue;

  let tsx = fs.readFileSync(path.join(page.src, "src/App.tsx"), "utf8");
  tsx = tsx.replaceAll("`/assets/${", "`/assets/" + page.slug + "/${");
  tsx = tsx.replaceAll('"/assets"', '"/assets/' + page.slug + '"');
  tsx = tsx.replaceAll('"/assets/', '"/assets/' + page.slug + '/');

  // Add the page scope class to the root element.
  tsx = tsx.replace(/className="site-shell"/, `className="site-shell ${page.cls}"`);
  tsx = tsx.replace(/className="page"/, `className="page ${page.cls}"`);

  fs.writeFileSync(`src/pages/${page.slug}.tsx`, `import "./${page.slug}.css";\n\n` + tsx.replace(/export default function App\(\)/, "export default function " + pageName(page.slug) + "()").replace(/\nexport default App;\s*$/, ""));
}

function pageName(slug) {
  return slug
    .split("-")
    .map((s) => s[0].toUpperCase() + s.slice(1))
    .join("") + "Page";
}

console.log("done");
