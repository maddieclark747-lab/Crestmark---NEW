# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home, About, What We Do, Partnerships, Submit an Opportunity, Contact, plus Projects (original root app content).
- User requires: preserve original designs/content exactly, no invented content, no stock photos/placeholders, explain plan before major changes, no removal of existing functionality. Works incrementally, page by page; occasionally refers to pages by the wrong name — resolve by inspecting the instructions' content.
- User is the current owner after a Bolt account transfer; supplies original image files directly (uploads into `public/images`) rather than using git LFS.
- GitHub repo: `https://github.com/maddieclark747-lab/Crestmark---NEW` (public, 47 commits) — accessible read-only; used as authoritative source for recovering original designs.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- Leadership bios, partnership/mandate content suggest B2B audience (investors, partners, landowners).

## Visual design & UX direction

- Stack: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Heroes use dark overlays + cover cropping with background-image pattern; preserve overlays when swapping image paths.
- Shared header/footer design language: white header bar, uppercase Lato nav links with gold active state (per current page), gold "Submit an opportunity" pill button, dark navy footer with gold column headings and copyright bar including Legal Disclaimer / Privacy Policy / Terms of Use items.
- **Navigation is one shared `SiteHeader` component** used by all seven pages (master = approved Projects page header): white bar, 177×46 logo, full nav links always visible — **no hamburger menu at any width** (links tighten spacing/font-size on smaller screens, wrap on narrow phones). Active state derived from router; logo links home. Standardized on the Projects header logo.
- **Projects page cards (restored):** original card design recovered from commit `7252b322` (`src/pages/projects.css`) plus user-provided screenshot as visual reference. Restored: 16px outer padding and corners, 205px image height with 8px corners, 523px card height, dark location text, gray fact labels, original lift/shadow hover, original tablet/mobile responsive behavior (original 180px mobile image height). Grid (3-col, 2/1 responsive) and detail modal behavior kept as-is.
- **Projects "Have an Opportunity We Should Review?" CTA section:** light background, 112px vertical spacing; side margins now fixed at 56px at every screen width (desktop, tablet, phone) per user request. Other Projects sections (hero, intro) keep their own inset style.

## Decisions, constraints & rationale

- Single app: react-router routes `/`, `/about`, `/what-we-do`, `/projects` (original content unchanged), `/partnerships`, `/contact`, `/submit-an-opportunity`; catch-all redirects to homepage.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class. These fixes are done and must not be undone. Shared `SiteHeader` uses its own uniquely-prefixed stylesheet (checked for collisions).
- Per-page asset folders (`/assets/home/…` etc.) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own footer design (headers are now shared).
- **Image recovery:** originally 26 of 29 unique PNGs were LFS stubs. All hero images restored via user uploads, JSX paths unchanged; ask before placing if a slot can't be confidently identified.
- Locked pages (do not modify): Home, About, What We Do, Partnerships. Projects page cleared for modification, but only within user-approved scopes — user has accepted small spacing adjustments there (e.g., the 56px CTA margins).
- Header standardization (done): single shared `SiteHeader` replaces seven per-page headers. **Do not modify header.**
- Link audit (done): all nav/CTA/footer/internal links fixed; `#confidentiality` anchor added on Submit an Opportunity; no dead links; catch-all route works.
- Project card restoration (done): sourced from commit `7252b322` + user screenshot; build verified clean.
- **Reverted:** a Partnerships page change was undone at user request — Partnerships is back to original padding and must stay untouched.
- Projects CTA margin change (done): fixed 56px side margins at all widths; everything else in that section untouched; build passes.
- Forms (Contact, Opportunity) client-only "thank you" states; Supabase persistence offered — pending user confirmation.
- No social media links exist anywhere on the site (flagged to user).

## Open questions & assumptions

- Legal Disclaimer / Privacy Policy / Terms of Use appear in every footer but no legal pages exist; dedicated pages offered — awaiting decision.
- Social media links absent; user may supply profiles to add to footers.
- Awaiting user confirmation: Supabase persistence for form submissions; possible dedicated legal routes.
- Remaining stubbed images (Submit an Opportunity non-hero slots, if any) still need user uploads.
- User hasn't yet reviewed the shared header or the restored project cards; may request visual tweaks to either.
- User hasn't confirmed whether 56px side margins should apply to other Projects sections (hero/intro) — current change is scoped to the opportunity CTA section only.