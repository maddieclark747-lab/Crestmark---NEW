# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home, About, What We Do, Partnerships, Submit an Opportunity, Contact, Projects, plus legal pages (Privacy Policy, Terms of Use, Legal Disclaimer).
- User requires: preserve original designs/content exactly, no invented content, no stock photos/placeholders, explain plan before major changes, no removal of existing functionality. Works incrementally, page by page; occasionally refers to pages by the wrong name — resolve by inspecting the instructions' content.
- User is the current owner after a Bolt account transfer; supplies original image files directly (uploads into `public/images`) rather than using git LFS.
- GitHub repo: `https://github.com/maddieclark747-lab/Crestmark---NEW` (public) — read-only; used as authoritative source for recovering original designs.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- Leadership bios, partnership/mandate content suggest B2B audience (investors, partners, landowners).
- Legal pages use numbered sections with verbatim supplied text — never paraphrase or invent legal wording.

## Visual design & UX direction

- Stack: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Heroes use dark overlays + cover cropping with background-image pattern; preserve overlays when swapping image paths.
- Shared header/footer design language: white header bar, uppercase Lato nav links with gold active state, gold "Submit an opportunity" pill button, dark navy footer with gold column headings and copyright bar including Legal Disclaimer / Privacy Policy / Terms of Use items.
- **Navigation is one shared `SiteHeader` component** used by all pages (master = approved Projects page header). Active state derived from router; logo links home.
- **Mobile hamburger (added):** below 820px nav links collapse into a hamburger beside the logo; white dropdown panel with stacked links + gold button; animates to X; closes on navigation; accessible (aria-expanded, labels). Above 820px desktop nav unchanged. Small phones shrink bar to 68px. Applied site-wide.
- **Projects page cards:** recovered from commit `7252b322` (`src/pages/projects.css`) plus user screenshot. Collapsed: 16px padding/corners, 205px image height (8px corners, 180px mobile), 523px card height, dark location text, gray fact labels, original lift/shadow hover. Grid (3-col, 2/1 responsive) unchanged.
- **Expandable project cards (done):** cards toggle collapsed ↔ expanded; smooth animation, "Show less", keyboard-accessible, all breakpoints. Old modal flow removed.
- Shared `Button` component renders links — point CTA destinations via it without altering look.
- **Responsive headings (done):** desktop H1/H2 sizes, fonts, colours untouched; all pages scale headings on phones. Tablet step (~50px hero title) added on Home, What We Do, Contact. Partnerships headings untouched (user-approved).
- **"Have an Opportunity We Should Review?" bottom CTA (done):** light background, 112px vertical spacing. Mobile margins: Projects page CTA uses slim 18px side insets matching the page's other phone-width sections; other pages' CTA mobile insets match each page's own shell margins. Desktop/tablet keep fixed 56px side margins everywhere. Mobile stacking fixed site-wide: image always below text (Home's arrangement is the master pattern).
- **Our Services cards — glass effect (done):** lower text panel of each card has frosted-glass treatment (translucent white, backdrop blur, subtle border, shadow); content/layout unchanged.
- **Legal pages share one design language** (Privacy Policy, Terms of Use, and now Legal Disclaimer): identical fonts, sizes/weights, palette, content width/margins, numbered section + bullet formatting, dividers, and structure — must look designed together.

## Decisions, constraints & rationale

- Single app: routes `/`, `/about`, `/what-we-do`, `/projects`, `/partnerships`, `/contact`, `/submit-an-opportunity`, plus `/privacy-policy`, `/terms-of-use`, `/legal-disclaimer`; catch-all redirects to homepage.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class. Shared `SiteHeader` uses uniquely-prefixed stylesheet.
- Per-page asset folders (`/assets/home/…` etc.) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own footer design.
- **Image recovery:** 26 of 29 original PNGs were LFS stubs; all hero images restored via user uploads, JSX paths unchanged; ask before placing if a slot can't be confidently identified.
- Locked pages (do not modify): Home, About, What We Do, Partnerships — user-approved exceptions allowed (responsive headings, CTA fixes, Our Services glass effect were explicitly requested).
- Header standardization (done); hamburger at user request — **desktop header styling must not change; hamburger breakpoint is 820px.**
- Link audit (done): all links fixed; `#confidentiality` anchor on Submit an Opportunity; catch-all route works.
- Reverted Partnerships change — stays at original padding.
- **CTA audit (done):** fixed six broken/misleading buttons; standardized email to `info@crestmarkventures.com`; contact form records consent checkbox. No styling changes.
- **Forms:** Contact and Opportunity forms connected to a real database (Supabase-style, insert-only, private) with genuine success/error states — do not fake success. Required checkboxes enforced on both.
- Mobile changes made via responsive CSS only — no markup or desktop-size edits.
- **Legal Disclaimer page (done):** all 12 user-supplied sections included verbatim, styled to match Privacy Policy / Terms of Use; contact email is clickable; all footer Legal Disclaimer links site-wide now point to `/legal-disclaimer`; build verified.

## Open questions & assumptions

- User hasn't device-tested the hamburger menu; may want restyled panel or different breakpoint.
- Social media links absent; user may supply profiles.
- Opportunity form file uploads: filenames saved but files not transferred anywhere — awaiting confirmation on storage.
- Remaining stubbed images (non-hero slots) may need user uploads.
- User hasn't reviewed shared header, restored cards, expand/collapse, CTA fixes, responsive heading steps, CTA mobile stacking/margin fixes, the Our Services glass effect, or the new Legal Disclaimer page; may request tweaks. New Projects CTA slim margins await user confirmation.
- Expanded-card copy sources: user's Figma prototype/screenshot; request further content rather than inventing.