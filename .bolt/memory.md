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
- Shared header/footer design language across pages: uppercase nav links, gold "Submit an opportunity" pill button, dark navy footer with gold column headings and copyright bar.
- Projects page design language (restored): full-height hero with dark overlay, centered intro section, 3-column project card grid (2/1 responsive) with location tags, titles, descriptions, scale/status facts, gold "View project details" links opening a detail modal, dark navy opportunity CTA section.

## Decisions, constraints & rationale

- Single app: one `package.json`, one entry point (root project), react-router with routes `/`, `/about`, `/what-we-do`, `/projects` (original content unchanged), `/partnerships`, `/contact`, `/submit-an-opportunity`.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class (e.g. `.page-home .hero`). These fixes are done and must not be undone.
- Per-page asset folders (`/assets/home/…`, `/assets/about/…`) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own header/footer design.
- Root Vite config simplified (removed missing Figma settings file import).
- **Image recovery progress:** Originally 26 of 29 unique page PNGs were Git LFS pointer stubs. All pages' hero images restored via user uploads (mapped by content + dimensions, JSX paths unchanged). Agreed process: user uploads originals per page, mapped to slots in place; ask before placing if a slot can't be confidently identified.
- Locked pages (do not modify): Home, About, What We Do, Partnerships.
- Hero replacements completed with only image-path changes, preserving overlays, cropping, and responsive positioning: Contact (`Hero_for_contact.png`), Submit an Opportunity (`Frame_85.png`).
- Forms (Contact, Opportunity) client-only "thank you" states; Supabase persistence offered — pending user confirmation. File uploads session-only unless persisted.
- **Projects page fix (done):** Project markup/content/routing were intact; the issue was a malformed, near-empty `projects.css` (not the GitHub folder structure). Stylesheet rebuilt from scratch as a scoped page stylesheet, reusing the site's existing navy/gold/typography/card patterns and shared header/footer design — no duplicate styling system. All project images, text, and descriptions unchanged. Responsive at desktop/tablet/mobile; build passes. Other pages untouched.

## Open questions & assumptions

- User to supply original image uploads for any remaining stubbed images (Submit an Opportunity non-hero slots, if any).
- Awaiting user confirmation: Supabase persistence for form submissions? Route naming adjustments if user disagrees with proposed paths?
- Unknown: whether original GitHub repo/LFS access exists as fallback for hydrating remaining stubbed images; user may instead keep supplying originals directly.
- Lock status: Contact and Submit an Opportunity not yet explicitly locked by user; Projects was cleared for modification and has been restyled — user may want changes to match the original intended design once reviewed.