# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home (from "Homepage NEW" export), About, What We Do, Partnerships, Submit an Opportunity, Contact, plus Projects (original root app content).
- User requires: preserve original designs/content exactly, no invented content, no stock photos/placeholders for missing images, explain plan before major changes, no removal of existing functionality.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- Leadership bios, partnership/mandate content suggest B2B audience (investors, partners, landowners).

## Visual design & UX direction

- Stack inferred across all sources: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Each export is a self-contained one-page site with its own header, footer, hero, and shared footer columns/nav items (same six nav items across pages).
- Assets: hash-named `/assets/<hash>.png`; same name ≠ same image across pages in some cases (e.g. `f09a6.png`).

## Decisions, constraints & rationale

- Single app: one `package.json`, one entry point (root project), react-router with routes `/`, `/about`, `/what-we-do`, `/projects` (original content unchanged), `/partnerships`, `/contact`, `/submit-an-opportunity`.
- Stylesheets cannot be merged (colliding class names like `.hero`, `.header`, `.footer` with different styles); scope each page's CSS under a page class (e.g. `.page-home .hero`). These CSS fixes are done and must not be undone.
- Per-page asset folders (`/assets/home/…`, `/assets/about/…`) to resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own header/footer design.
- Root Vite config simplified (removed missing Figma settings file import).
- **Image crisis (resolved as far as possible locally):** 26 of 29 unique page PNGs are Git LFS pointer stubs (132-byte text files) — original bytes were never hydrated on this machine. Paths/code are correct; LFS sha256 hashes verified per stub. One root-level real PNG (hero, 1774×887) matched stub hashes on Home, Contact, Partnerships and was copied to restore those three. Searched project, `/tmp/claude-git-backup/` (only contains the 9 root-level real images), Supabase storage, and full filesystem — remaining 26 are unrecoverable locally; no git remote or clone URL available. SVGs and Projects page images are fine.
- Forms (Contact, Opportunity) client-only "thank you" states; Supabase persistence offered — pending user confirmation. File uploads session-only unless persisted.

## Open questions & assumptions

- **Blocked on user:** 26 original page images must be supplied — either re-uploaded directly or by connecting the original GitHub repo so Git LFS files can be pulled. No placeholders/stock images allowed.
- Awaiting user confirmation: (1) Supabase persistence for form submissions? (2) "Homepage NEW" as `/` and original app as `/projects`?
- Possible route naming adjustments if user disagrees with proposed paths.