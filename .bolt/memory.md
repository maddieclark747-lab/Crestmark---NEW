# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home (from "Homepage NEW" export), About, What We Do, Partnerships, Submit an Opportunity, Contact, plus Projects (original root app content).
- User requires: preserve original designs/content exactly, no invented content, explain plan before major changes, no removal of existing functionality.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- Leadership bios, partnership/mandate content suggest B2B audience (investors, partners, landowners).

## Visual design & UX direction

- Stack inferred across all sources: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Each export is a self-contained one-page site with its own header, footer, hero, and shared footer columns/nav items (same six nav items across pages).
- Assets: hash-named `/assets/<hash>.png` with cross-page name collisions (same name ≠ same image in some cases, e.g. `f09a6.png`).

## Decisions, constraints & rationale

- Single app: one `package.json`, one entry point (root project), react-router with routes `/`, `/about`, `/what-we-do`, `/projects` (original content unchanged), `/partnerships`, `/contact`, `/submit-an-opportunity`.
- Stylesheets cannot be merged (colliding class names like `.hero`, `.header`, `.footer` with different styles); scope each page's CSS under a page class (e.g. `.page-home .hero`) to preserve visuals.
- Per-page asset folders (`/assets/home/…`, `/assets/about/…`) to resolve image name collisions; originals untouched.
- Rewrite export nav anchor links (`#about`) to real routes; keep each page's own header/footer design intact.
- Root Vite config imports a missing Figma settings file — simplify to essentials.
- Forms (Contact, Opportunity) currently client-only "thank you" states; offered Supabase persistence — pending user confirmation. File uploads remain session-only unless persisted.

## Open questions & assumptions

- Awaiting user confirmation: (1) Supabase persistence for form submissions? (2) "Homepage NEW" as `/` and original app as `/projects`?
- Possible route naming adjustments if user disagrees with proposed paths.