# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home (from "Homepage NEW" export), About, What We Do, Partnerships, Submit an Opportunity, Contact, plus Projects (original root app content).
- User requires: preserve original designs/content exactly, no invented content, no stock photos/placeholders, explain plan before major changes, no removal of existing functionality. User is now the current owner after a Bolt account transfer.
- User works incrementally, page by page; homepage first, other pages pending explicit go-ahead.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- Leadership bios, partnership/mandate content suggest B2B audience (investors, partners, landowners).

## Visual design & UX direction

- Stack: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Each export is a self-contained one-page site with its own header, footer, hero, and shared footer columns/nav items (same six nav items across pages).
- Assets: hash-named `/assets/<hash>.png`; same name ≠ same image across pages in some cases (e.g. `f09a6.png`).
- Homepage imagery: five service-card photos (residential land, industrial, multifamily, build-to-rent, hospitality) plus about/experience/opportunity team & meeting images; hero intact.

## Decisions, constraints & rationale

- Single app: one `package.json`, one entry point (root project), react-router with routes `/`, `/about`, `/what-we-do`, `/projects` (original content unchanged), `/partnerships`, `/contact`, `/submit-an-opportunity`.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class (e.g. `.page-home .hero`). These fixes are done and must not be undone.
- Per-page asset folders (`/assets/home/…`, `/assets/about/…`) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own header/footer design.
- Root Vite config simplified (removed missing Figma settings file import).
- **Image recovery progress:** 26 of 29 unique page PNGs were Git LFS pointer stubs. User uploaded 8 original homepage images into `public/images`; all 8 were mapped by subject to their homepage slots, replacing stubs in place (JSX paths unchanged, no layout/styling edits). Build passes; homepage images fully restored.
- Remaining ~18 stubbed images affect other pages (About, What We Do, etc.); recovery via `git lfs pull` from an external clone remains the agreed fallback if user can supply originals page by page.
- Forms (Contact, Opportunity) client-only "thank you" states; Supabase persistence offered — pending user confirmation. File uploads session-only unless persisted.

## Open questions & assumptions

- **Awaiting user:** confirmation that homepage restoration looks right; go-ahead to restore images for other pages (originals must be uploaded per page).
- Awaiting user confirmation: (1) Supabase persistence for form submissions? (2) "Homepage NEW" as `/` and original app as `/projects`?
- Possible route naming adjustments if user disagrees with proposed paths.
- Unknown: whether original GitHub repo/LFS access exists for hydrating the remaining ~18 stubbed images; user may instead supply originals directly.