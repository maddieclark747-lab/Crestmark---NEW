# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home (from "Homepage NEW" export), About, What We Do, Partnerships, Submit an Opportunity, Contact, plus Projects (original root app content).
- User requires: preserve original designs/content exactly, no invented content, no stock photos/placeholders for missing images, explain plan before major changes, no removal of existing functionality. User is now the current owner after a Bolt account transfer of the project.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- Leadership bios, partnership/mandate content suggest B2B audience (investors, partners, landowners).

## Visual design & UX direction

- Stack: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Each export is a self-contained one-page site with its own header, footer, hero, and shared footer columns/nav items (same six nav items across pages).
- Assets: hash-named `/assets/<hash>.png`; same name ≠ same image across pages in some cases (e.g. `f09a6.png`).

## Decisions, constraints & rationale

- Single app: one `package.json`, one entry point (root project), react-router with routes `/`, `/about`, `/what-we-do`, `/projects` (original content unchanged), `/partnerships`, `/contact`, `/submit-an-opportunity`.
- Stylesheets cannot be merged (colliding class names like `.hero`, `.header`, `.footer`); each page's CSS scoped under a page class (e.g. `.page-home .hero`). These CSS fixes are done and must not be undone.
- Per-page asset folders (`/assets/home/…`, `/assets/about/…`) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own header/footer design.
- Root Vite config simplified (removed missing Figma settings file import).
- **Image crisis (unresolved):** 26 of 29 unique page PNGs are Git LFS pointer stubs (132-byte text files); LFS sha256 hashes verified per stub. Three restored locally from a matching real root-level hero PNG (1774×887). Remaining 26 unrecoverable locally; project has only two local Bolt commits, no remote configured. SVGs and Projects page images are fine.
- **Transfer/GitHub diagnosis (per Bolt docs, no changes made):** Bolt's project transfer removes the GitHub integration when the new owner accepts. Arrival with bare LFS pointers + no remote indicates the files were manually imported/copied without LFS hydration rather than a working direct GitHub sync. Reconnecting the repo in Bolt would create a new project, not merge files here, and whether Bolt's import hydrates LFS is unverified.
- **Agreed recovery path (user accepted reasoning, not yet executed):** clone original repo externally, `git lfs pull`, verify PNGs against recorded byte counts/hashes, then upload into this project for placement and hash verification. No placeholders/stock images allowed.
- Forms (Contact, Opportunity) client-only "thank you" states; Supabase persistence offered — pending user confirmation. File uploads session-only unless persisted.

## Open questions & assumptions

- **Blocked on user:** supply the 26 original page images via the hydrated-LFS clone workflow above (or equivalent). User explicitly asked for no project changes until recovery approach is decided.
- Awaiting user confirmation: (1) Supabase persistence for form submissions? (2) "Homepage NEW" as `/` and original app as `/projects`?
- Possible route naming adjustments if user disagrees with proposed paths.
- Unknown: actual URL/existence of the original GitHub repository and whether the original owner can run the clone + `git lfs pull`.