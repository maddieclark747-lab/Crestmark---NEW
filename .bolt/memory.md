# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home, About, What We Do, Partnerships, Submit an Opportunity, Contact, plus Projects (original root app content).
- User requires: preserve original designs/content exactly, no invented content, no stock photos/placeholders, explain plan before major changes, no removal of existing functionality. User works incrementally, page by page; occasionally refers to pages by the wrong name (e.g. "Contact" meaning "Submit an Opportunity") — resolve by inspecting the instructions' content.
- User is the current owner after a Bolt account transfer; supplies original image files directly (uploads into `public/images`) rather than using git LFS.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- Leadership bios, partnership/mandate content suggest B2B audience (investors, partners, landowners).

## Visual design & UX direction

- Stack: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Each export is a self-contained one-page site with its own header, footer, hero, and shared footer columns/nav items (same six nav items across pages).
- Assets: hash-named `/assets/<hash>.png`; same name ≠ same image across pages in some cases (e.g. `f09a6.png`). Image identity in slots confirmed by matching uploaded dimensions to original slot sizing.
- Heroes use dark overlays + cover cropping with background-image pattern; text/buttons remain readable via existing overlay — preserve these when swapping image paths.

## Decisions, constraints & rationale

- Single app: one `package.json`, one entry point (root project), react-router with routes `/`, `/about`, `/what-we-do`, `/projects` (original content unchanged), `/partnerships`, `/contact`, `/submit-an-opportunity`.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class (e.g. `.page-home .hero`). These fixes are done and must not be undone.
- Per-page asset folders (`/assets/home/…`, `/assets/about/…`) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own header/footer design.
- Root Vite config simplified (removed missing Figma settings file import).
- **Image recovery progress:** Originally 26 of 29 unique page PNGs were Git LFS pointer stubs. All pages' hero images restored via user uploads (mapped by content + dimensions, JSX paths unchanged); remaining stubbed images are limited to Submit an Opportunity and possibly others — agreed process is user uploads originals per page, mapped to slots in place. If a slot can't be confidently identified, ask before placing.
- Locked pages (do not modify): Home, About, What We Do, Partnerships.
- Hero replacements completed with only image-path changes, preserving overlays, cropping, and responsive positioning: Contact (`Hero_for_contact.png`), Submit an Opportunity (`Frame_85.png`).
- Forms (Contact, Opportunity) client-only "thank you" states; Supabase persistence offered — pending user confirmation. File uploads session-only unless persisted.

## Open questions & assumptions

- **Next:** user to supply original image uploads for any remaining stubbed images (Submit an Opportunity non-hero slots, if any).
- Awaiting user confirmation: Supabase persistence for form submissions? Route naming adjustments if user disagrees with proposed paths?
- Unknown: whether original GitHub repo/LFS access exists as fallback for hydrating remaining stubbed images; user may instead keep supplying originals directly.
- Contact page not yet explicitly locked by user (unlike Home/About/What We Do/Partnerships); Submit an Opportunity not yet locked either.