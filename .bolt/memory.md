# Project memory

## Product intent & audience

- Crestmark corporate website (real estate / property investment firm). Single integrated site combining a root "projects showcase" app with six Figma-generated page exports in `figma-exports/` (backup, must remain untouched).
- Pages: Home, About, What We Do, Partnerships, Submit an Opportunity, Contact, Projects, plus legal pages (Privacy Policy, Terms of Use, Legal Disclaimer).
- User requires: preserve original designs/content exactly, no invented content, no stock photos/placeholders, explain plan before major changes, no removal of existing functionality. Works incrementally, page by page; occasionally refers to pages by the wrong name — resolve by inspecting the instructions' content.
- User is the current owner after a Bolt account transfer; supplies original image files directly (uploads into `public/images`) rather than using git LFS.
- GitHub repo: `https://github.com/maddieclark747-lab/Crestmark---NEW` (public) — read-only; authoritative source for recovering original designs.

## Brand personality & voice

- Professional investment/property brand: dark navy + gold accent theme, polished institutional tone.
- B2B audience (investors, partners, landowners).
- Legal pages use numbered sections with verbatim supplied text — never paraphrase or invent legal wording.

## Visual design & UX direction

- Stack: React 19, Vite 8, Tailwind 4 (present but exports use plain CSS classes in markup), TypeScript.
- Fonts: DM Sans, Inter, Lato — mixed CDN (Figma) and one local font file; plan is local file globally.
- Heroes use dark overlays + cover cropping with background-image pattern; preserve overlays when swapping image paths.
- Shared header/footer design language: white header bar, uppercase Lato nav links with gold active state, gold "Submit an opportunity" pill button, dark navy footer with gold column headings and copyright bar with Legal Disclaimer / Privacy Policy / Terms of Use items.
- **One shared `SiteHeader` component** on all pages (master = approved Projects page header). Active state from router; logo links home.
- **Mobile hamburger:** below 820px nav collapses into a hamburger beside the logo; white dropdown panel with stacked links + gold button; animates to X; closes on navigation; accessible (aria-expanded, labels). Desktop nav unchanged above 820px. Small phones shrink bar to 68px. Gold button side padding widened 14px → 24px (mobile only).
- **Sticky mobile header (done):** mobile nav bar is `position: sticky` at top so menu is always reachable while scrolling; desktop unaffected. Required switching each page's root wrapper from `overflow: hidden` to `overflow: clip` (same visual clipping, but doesn't silently disable sticky) — remember this gotcha for future sticky elements.
- **Projects page cards:** recovered from commit `7252b322` plus user screenshot. Collapsed: 16px padding/corners, 205px image height (8px corners, 180px mobile), 523px card height, dark location text, gray fact labels, original lift/shadow hover. Grid (3-col, 2/1 responsive) unchanged.
- **Expandable project cards (done):** toggle collapsed ↔ expanded; smooth animation, "Show less", keyboard-accessible, all breakpoints. Old modal flow removed.
- Shared `Button` component renders links — point CTA destinations via it without altering look.
- **Responsive headings (done):** desktop sizes untouched; headings scale on phones; tablet step (~50px hero title) on Home, What We Do, Contact. Partnerships headings untouched (user-approved).
- **"Have an Opportunity We Should Review?" bottom CTA (done):** light background, 112px vertical spacing. Mobile margins: Projects CTA uses slim 18px insets; other pages match each page's own shell margins. Desktop/tablet keep fixed 56px side margins. Mobile stacking site-wide: image always below text (Home's pattern is master).
- **Our Services cards — glass effect (done):** frosted-glass text panels (translucent white, backdrop blur, subtle border, shadow); content/layout unchanged.
- **Legal pages share one design language** (Privacy Policy, Terms of Use, Legal Disclaimer): identical fonts, sizes/weights, palette, content width, numbered section + bullet formatting, dividers.
- **Mobile hero CTA spacing (done, fully standardized):** exactly 64px guaranteed space beneath the last CTA button on every hero, on all seven hero pages, at every mobile breakpoint. Desktop layouts and headline positioning untouched.

## Decisions, constraints & rationale

- Routes: `/`, `/about`, `/what-we-do`, `/projects`, `/partnerships`, `/contact`, `/submit-an-opportunity`, `/privacy-policy`, `/terms-of-use`, `/legal-disclaimer`; catch-all redirects to homepage.
- Stylesheets cannot be merged (colliding class names); each page's CSS scoped under a page class. Shared `SiteHeader` uses uniquely-prefixed stylesheet.
- Per-page asset folders (`/assets/home/…` etc.) resolve image name collisions; originals untouched.
- Export nav anchor links rewritten to real routes; each page keeps its own footer design.
- **Image recovery:** 26 of 29 original PNGs were LFS stubs; heroes restored via user uploads, JSX paths unchanged; ask before placing if a slot can't be confidently identified.
- Locked pages (no modifications): Home, About, What We Do, Partnerships — user-approved exceptions only.
- Desktop header styling must not change; hamburger breakpoint is 820px; mobile changes via responsive CSS only — no markup or desktop-size edits.
- Link audit (done): all links fixed; `#confidentiality` anchor on Submit an Opportunity; catch-all works. Reverted Partnerships change — stays at original padding.
- **CTA audit (done):** fixed six broken/misleading buttons; standardized email to `info@crestmarkventures.com`; contact form records consent checkbox. No styling changes.
- **Forms:** Contact and Opportunity forms connected to a real database (Supabase-style, insert-only, private) with genuine success/error states — do not fake success. Required checkboxes enforced on both.
- **Legal Disclaimer (done):** all 12 user-supplied sections verbatim, matching legal design; clickable contact email; all footer Legal Disclaimer links point to `/legal-disclaimer`; build verified.
- **Build-to-Rent photo swap (done):** Home "Our Services" Build-to-Rent card uses user-uploaded image via image helper prefixing the service asset folder; text, link, sizing/crop, glass styling unchanged. Build verified.
- Image-swap lesson: verify the actual asset filename used by the target card before editing, and account for path-prefixing helpers.
- **Sticky mobile header (done):** implemented via responsive CSS on the shared header; enabling it surfaced that all seven page root wrappers used `overflow: hidden`, which silently breaks `position: sticky` — switched to `overflow: clip` per page. Mobile-only, desktop untouched, build verified.

## Open questions & assumptions

- Social media links absent; user may supply profiles.
- Opportunity form file uploads: filenames saved but files not transferred anywhere — awaiting confirmation on storage.
- Remaining stubbed images (non-hero slots) may need user uploads.
- User hasn't device-tested the sticky mobile header or hamburger panel styling beyond the padding tweak; may want tuning or a different breakpoint.
- The 64px standardized hero CTA spacing awaits user visual confirmation; may want tuning or per-page adjustments.
- User hasn't reviewed shared header, restored cards, expand/collapse, CTA fixes, responsive heading steps, CTA mobile stacking/margin fixes, the Our Services glass effect, the Legal Disclaimer page, or the Build-to-Rent image swap; may request tweaks. New Projects CTA slim margins await confirmation.
- Expanded-card copy sources: user's Figma prototype/screenshot; request further content rather than inventing.