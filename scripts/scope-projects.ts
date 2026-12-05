// Scopes the original root stylesheet under .page-projects for the Projects page.
import fs from "node:fs";

function scopeCss(css: string, scope: string): string {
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
    const body = css.slice(braceStart + 1, j - 1);
    const sel = rawSelector.trim();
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

let css = fs.readFileSync("src/index.css", "utf8");
css = css.replace(/@import\s+["']tailwindcss["'];?/g, "");
css = css.replace(/@font-face\s*\{[^}]*\}\s*/g, "");
css = scopeCss(css, ".page-projects");
fs.writeFileSync(
  "src/pages/projects.css",
  "/* projects — scoped from the original root stylesheet */\n" + css.trim() + "\n",
);
console.log("projects.css written");
