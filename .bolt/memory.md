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
- Heroes use dark overlays + cover cropping with background-image pattern; preserve overlays when swapping image paths.
- Shared header/footer design language: white header bar, uppercase Lato nav links with gold active state (per current page), gold "Submit an opportunity" pill button, dark navy footer with gold column headings and copyright bar including Legal Disclaimer / Privacy Policy / Terms of Use items.
- **Navigation is one shared `SiteHeader` component** used by all seven pages (master = approved Projects page header): white bar, 177×46 logo, full nav links always visible — **no hamburger menu at any width** (links tighten spacing/font-size on smaller screens, wrap on narrow phones). Active state derived from router; logo links home. Standardized on the Projects header logo.
- **Projects page:** user says current project cards no longer match their original design and wants the original card design restored (layout, proportions, image sizing, typography, spacing, borders, colors, hover effects), keeping images/titles/descriptions intact, responsive, links working. Current card styling is a later custom rebuild (3-column grid, 2/1 responsive, detail modal); the original card design is NOT available locally (not in Figma exports) — restoration is blocked awaiting the user's source (repo link, screenshot, or files). Do not invent a replacement. Hero, intro, and navy opportunity CTA section on Projects page are not to be redesigned.

## Decisions, constraints & rationale

- Single app: react-router routes `/`, `/about`, `/what-we-do`, `/projects` (original content unchanged), `/partnerships`, `/contact`, `/submit-an-opportunity`; catch-all redirects to homepage.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class. These fixes are done and must not be undone. Shared `SiteHeader` uses its own uniquely-prefixed stylesheet (checked for collisions).
- Per-page asset folders (`/assets/home/…` etc.) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own footer design (headers are now shared).
- **Image recovery:** originally 26 of 29 unique PNGs were LFS stubs. All hero images restored via user uploads, JSX paths unchanged; ask before placing if a slot can't be confidently identified.
- Locked pages (do not modify): Home, About, What We Do, Partnerships. Projects page cleared for modification, but only within user-approved scopes.
- Header standardization (done): replaced seven separate header implementations with the single shared `SiteHeader`; per-page header markup/menu state removed; old per-page header CSS unused; verified, builds cleanly. **Do not modify header.**
- Link audit (done): all nav/CTA/footer/internal links fixed across all seven pages; `#confidentiality` anchor added on Submit an Opportunity; verified no dead links, catch-all route works.
- Forms (Contact, Opportunity) client-only "thank you" states; Supabase persistence offered — pending user confirmation.
- No social media links exist anywhere on the site (flagged to user).

## Open questions & assumptions

- **Project card restoration (blocked):** original card design source not found locally; asked user for GitHub repo link, screenshot, or original card files. No card changes made.
- Legal Disclaimer / Privacy Policy / Terms of Use appear in every footer but no legal pages exist; dedicated pages offered — awaiting decision.
- Social media links absent; user may supply profiles to add to footers.
- Awaiting user confirmation: Supabase persistence for form submissions; possible dedicated legal routes.
- Remaining stubbed images (Submit an Opportunity non-hero slots, if any) still need user uploads.
- User hasn't yet reviewed the new shared header; may request visual tweaks.