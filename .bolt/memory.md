# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home, About, What We Do, Partnerships, Submit an Opportunity, Contact, plus Projects (original root app content).
- User requires: preserve original designs/content exactly, no invented content, no stock photos/placeholders, explain plan before major changes, no removal of existing functionality. Works incrementally, page by page; occasionally refers to pages by the wrong name — resolve by inspecting the instructions' content.
- User is the current owner after a Bolt account transfer; supplies original image files directly (uploads into `public/images`) rather than using git LFS.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- Leadership bios, partnership/mandate content suggest B2B audience (investors, partners, landowners).

## Visual design & UX direction

- Stack: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Each export is a self-contained one-page site with its own header, footer, hero, and shared footer columns/nav items (same six nav items across pages).
- Assets: hash-named `/assets/<hash>.png`; same name ≠ same image across pages in some cases. Image identity confirmed by matching uploaded dimensions to original slot sizing.
- Heroes use dark overlays + cover cropping with background-image pattern; preserve overlays when swapping image paths.
- Shared header/footer design language: uppercase nav links, gold "Submit an opportunity" pill button, dark navy footer with gold column headings and copyright bar including Legal Disclaimer / Privacy Policy / Terms of Use items.
- Projects page: full-height hero, centered intro, 3-column project card grid (2/1 responsive) with detail modal, dark navy opportunity CTA section.

## Decisions, constraints & rationale

- Single app: react-router routes `/`, `/about`, `/what-we-do`, `/projects` (original content unchanged), `/partnerships`, `/contact`, `/submit-an-opportunity`; catch-all redirects to homepage.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class. These fixes are done and must not be undone.
- Per-page asset folders (`/assets/home/…` etc.) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own header/footer design.
- **Image recovery:** originally 26 of 29 unique PNGs were LFS stubs. All hero images restored via user uploads, JSX paths unchanged; ask before placing if a slot can't be confidently identified.
- Locked pages (do not modify): Home, About, What We Do, Partnerships.
- Forms (Contact, Opportunity) client-only "thank you" states; Supabase persistence offered — pending user confirmation.
- Projects page fix (done): issue was malformed `projects.css`; rebuilt as scoped stylesheet reusing site patterns. All content/images unchanged.
- **Link audit (done):** full nav/CTA/footer/internal-link audit across all seven pages. Fixed: (1) What We Do nav items (desktop + mobile) pointed to in-page anchors → now real page routes; (2) Home "About Crestmark" → About; (3) Home "View Projects" → Projects; (4) About hero "Explore Projects" → Projects; (5) About lower "Explore Projects" → Projects; (6) Projects footer legal links re-pointed to About page's working pattern; (7) added `#confidentiality` anchor on Submit an Opportunity for its legal links.
- Verified working: all logos → home, all "Submit an Opportunity" CTAs, tel:/mailto: links, contact/partnerships route maps, project modal, no `href="#"` dead links, catch-all route.
- No social media links exist anywhere on the site (flagged to user).

## Open questions & assumptions

- Legal Disclaimer / Privacy Policy / Terms of Use appear in every footer but no legal pages exist; currently scroll to top/footer or Confidentiality section. User offered dedicated pages — awaiting decision.
- Social media links absent; user may supply profiles to add to footers.
- Awaiting user confirmation: Supabase persistence for form submissions; possible dedicated legal routes.
- Remaining stubbed images (Submit an Opportunity non-hero slots, if any) still need user uploads.
- Projects page was cleared for modification and restyled; user may request tweaks after review.