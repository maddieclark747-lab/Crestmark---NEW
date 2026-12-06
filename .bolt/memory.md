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
- **Navigation is one shared `SiteHeader` component** used by all seven pages (master = approved Projects page header). Active state derived from router; logo links home.
- **Mobile hamburger (added):** below 820px nav links collapse into a hamburger button beside the logo; opening shows a white dropdown panel with all nav links + gold button stacked full-width; hamburger animates to X; menu closes on link selection/navigation; keyboard/screen-reader accessible (aria-expanded, "Open/Close menu" labels). Above 820px desktop nav is unchanged — full links always visible, no hamburger. Small phones shrink bar to 68px. Applied site-wide via the shared header.
- **Projects page cards:** original design recovered from commit `7252b322` (`src/pages/projects.css`) plus user screenshot. Collapsed state: 16px outer padding/corners, 205px image height (8px corners, 180px mobile), 523px card height, dark location text, gray fact labels, original lift/shadow hover. Grid (3-col, 2/1 responsive) unchanged.
- **Expandable project cards (done):** per user's Figma prototype. Cards toggle between collapsed (original design + "View Project Details" indicator) and expanded state with supporting copy; smooth animation, "Show less", keyboard-accessible, all breakpoints. Old modal flow removed.
- **Projects "Have an Opportunity We Should Review?" CTA section:** light background, 112px vertical spacing; fixed 56px side margins at every screen width. Other Projects sections keep their own inset style.
- Shared `Button` component renders links — point CTA destinations via that component without altering its look.

## Decisions, constraints & rationale

- Single app: react-router routes `/`, `/about`, `/what-we-do`, `/projects`, `/partnerships`, `/contact`, `/submit-an-opportunity`; catch-all redirects to homepage.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class. Shared `SiteHeader` uses uniquely-prefixed stylesheet.
- Per-page asset folders (`/assets/home/…` etc.) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own footer design.
- **Image recovery:** 26 of 29 original PNGs were LFS stubs; all hero images restored via user uploads, JSX paths unchanged; ask before placing if a slot can't be confidently identified.
- Locked pages (do not modify): Home, About, What We Do, Partnerships. Projects page cleared for modification but only within user-approved scopes.
- Header standardization (done); hamburger added at user request — **desktop header styling must not change; hamburger breakpoint is 820px.**
- Link audit (done): all links fixed; `#confidentiality` anchor added on Submit an Opportunity; catch-all route works.
- Reverted: a Partnerships change was undone at user request — Partnerships stays at original padding.
- **CTA audit (done):** six broken/misleading buttons fixed across Home, About, What We Do: three "Submit an Opportunity" CTAs opened email instead of the form (now route to `/submit-an-opportunity`); two "Contact Crestmark" links used wrong `contact@crestmarkventures.com` (standardized to `info@crestmarkventures.com`); contact form now records consent checkbox value. No styling changes; header/cards untouched.
- **Forms:** both Contact and Opportunity forms connected to a real database (Supabase-style, insert-only, private) with genuine success/error states — do not fake success messages. Contact form already enforced required checkboxes; opportunity form's two required acknowledgement checkboxes now enforced before send (done).
- Expanded-card supporting copy came from the user's Figma prototype screenshot; existing preview text/descriptions unchanged.
- No social media links exist anywhere on the site (flagged to user).

## Open questions & assumptions

- User hasn't yet device-tested the new hamburger menu; may want restyled panel (darker, full-screen) or different breakpoint.
- Legal Disclaimer / Privacy Policy / Terms of Use footer links still lead nowhere; dedicated pages offered — awaiting decision.
- Social media links absent; user may supply profiles.
- Opportunity form file uploads: filenames are saved but files aren't transferred anywhere (no document storage). User must confirm if actual file delivery/storage is wanted.
- Remaining stubbed images (Submit an Opportunity non-hero slots, if any) still need user uploads.
- User hasn't yet reviewed the shared header, restored project cards, expand/collapse interaction, or the CTA fixes; may request visual tweaks.
- Unconfirmed whether 56px side margins should apply to other Projects sections (hero/intro) — currently scoped to the opportunity CTA section only.
- Expanded-state copy sources: user's Figma prototype/screenshot; request further content rather than inventing.