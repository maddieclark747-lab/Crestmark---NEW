# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home, About, What We Do, Partnerships, Submit an Opportunity, Contact, plus Projects.
- User requires: preserve original designs/content exactly, no invented content, no stock photos/placeholders, explain plan before major changes, no removal of existing functionality. Works incrementally, page by page; occasionally refers to pages by the wrong name — resolve by inspecting the instructions' content.
- User is the current owner after a Bolt account transfer; supplies original image files directly (uploads into `public/images`) rather than using git LFS.
- GitHub repo: `https://github.com/maddieclark747-lab/Crestmark---NEW` (public) — read-only; used as authoritative source for recovering original designs.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- Leadership bios, partnership/mandate content suggest B2B audience (investors, partners, landowners).

## Visual design & UX direction

- Stack: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Heroes use dark overlays + cover cropping with background-image pattern; preserve overlays when swapping image paths.
- Shared header/footer design language: white header bar, uppercase Lato nav links with gold active state, gold "Submit an opportunity" pill button, dark navy footer with gold column headings and copyright bar including Legal Disclaimer / Privacy Policy / Terms of Use items.
- **Navigation is one shared `SiteHeader` component** used by all seven pages (master = approved Projects page header): white bar, 177×46 logo, full nav links always visible — **no hamburger menu at any width**. Active state derived from router; logo links home.
- **Projects page cards:** original design recovered from commit `7252b322` (`src/pages/projects.css`) plus user screenshot. Collapsed state: 16px outer padding/corners, 205px image height (8px corners, 180px mobile), 523px card height, dark location text, gray fact labels, original lift/shadow hover. Grid (3-col, 2/1 responsive) unchanged.
- **Expandable project cards (done):** per user's Figma prototype. Each card toggles independently between collapsed (original design + "View Project Details" indicator) and expanded state revealing supporting description and role copy from the user's reference screenshot. Smooth expand/collapse animation, "Show less" control, keyboard-accessible button semantics, works at all breakpoints. Old modal-only detail flow and its CSS removed.
- **Projects "Have an Opportunity We Should Review?" CTA section:** light background, 112px vertical spacing; fixed 56px side margins at every screen width. Other Projects sections keep their own inset style.

## Decisions, constraints & rationale

- Single app: react-router routes `/`, `/about`, `/what-we-do`, `/projects`, `/partnerships`, `/contact`, `/submit-an-opportunity`; catch-all redirects to homepage.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class. Shared `SiteHeader` uses uniquely-prefixed stylesheet.
- Per-page asset folders (`/assets/home/…` etc.) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own footer design.
- **Image recovery:** 26 of 29 original PNGs were LFS stubs; all hero images restored via user uploads, JSX paths unchanged; ask before placing if a slot can't be confidently identified.
- Locked pages (do not modify): Home, About, What We Do, Partnerships. Projects page cleared for modification but only within user-approved scopes.
- Header standardization (done): **do not modify header.**
- Link audit (done): all links fixed; `#confidentiality` anchor added on Submit an Opportunity; catch-all route works.
- Reverted: a Partnerships change was undone at user request — Partnerships stays at original padding.
- Expanded-card supporting copy was added from the user's Figma prototype screenshot (not present in original data); existing preview text and descriptions unchanged.
- Forms (Contact, Opportunity) client-only "thank you" states; Supabase persistence offered — pending user confirmation.
- No social media links exist anywhere on the site (flagged to user).

## Open questions & assumptions

- Legal Disclaimer / Privacy Policy / Terms of Use appear in every footer but no legal pages exist; dedicated pages offered — awaiting decision.
- Social media links absent; user may supply profiles.
- Awaiting user confirmation: Supabase persistence for form submissions; possible dedicated legal routes.
- Remaining stubbed images (Submit an Opportunity non-hero slots, if any) still need user uploads.
- User hasn't yet reviewed the shared header, restored project cards, or the new expand/collapse interaction; may request visual tweaks.
- Unconfirmed whether 56px side margins should apply to other Projects sections (hero/intro) — currently scoped to the opportunity CTA section only.
- Expanded-state copy sources: user's Figma prototype/screenshot; if further expanded content is needed, request it rather than inventing.