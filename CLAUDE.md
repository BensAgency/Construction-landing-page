# CLAUDE.md — Frontend Website Rules

## Always Do First
- **Before writing any frontend code**, think deeply about visual hierarchy, premium aesthetics, and brand consistency. Aim for designs that look like they cost $10,000+.

## Reference Images
- If a reference image is provided: match layout, spacing, typography, and color exactly. Swap in placeholder content (images via `https://placehold.co/`, generic copy). Do not improve or add to the design.
- If no reference image: design from scratch with high craft (see guardrails below).
- Screenshot your output, compare against reference, fix mismatches, re-screenshot. Do at least 2 comparison rounds. Stop only when no visible differences remain or user says so.

## Local Server
- **Always serve on localhost** — never screenshot a `file:///` URL.
- Start the dev server: `node serve.mjs` (serves the project root at `http://localhost:3000`)
- `serve.mjs` lives in the project root. Start it in the background before taking any screenshots.
- If the server is already running, do not start a second instance.

## Screenshot Workflow
- Puppeteer is installed at `C:/Users/pc/AppData/Local/Temp/puppeteer-test/`. Chrome cache is at `C:/Users/pc/.cache/puppeteer/`.
- **Always screenshot from localhost:** `node screenshot.mjs http://localhost:3000`
- Screenshots are saved automatically to `./temporary screenshots/screenshot-N.png` (auto-incremented, never overwritten).
- Optional label suffix: `node screenshot.mjs http://localhost:3000 label` → saves as `screenshot-N-label.png`
- `screenshot.mjs` lives in the project root. Use it as-is.
- After screenshotting, read the PNG from `temporary screenshots/` with the Read tool — Claude can see and analyze the image directly.
- When comparing, be specific: "heading is 32px but reference shows ~24px", "card gap is 16px but should be 24px"
- Check: spacing/padding, font size/weight/line-height, colors (exact hex), alignment, border-radius, shadows, image sizing

## Output Defaults
- Single `index.html` file, all styles inline, unless user says otherwise
- Tailwind CSS via CDN: `<script src="https://cdn.tailwindcss.com"></script>`
- Placeholder images: `https://placehold.co/WIDTHxHEIGHT`
- Mobile-first responsive

## Brand Assets
- Always check the `brand_assets/` folder before designing. It may contain logos, color guides, style guides, or images.
- If assets exist there, use them. Do not use placeholders where real assets are available.
- If a logo is present, use it. If a color palette is defined, use those exact values — do not invent brand colors.

## Premium Design Principles
- **Whitespace is luxury.** Use generous padding and margins. Crowded = cheap. Spacious = expensive.
- **Hero sections:** Full viewport height, large editorial typography (clamp 64px–120px), subtle background texture or gradient, one clear CTA.
- **Section rhythm:** Alternate light/dark sections with purpose. Never stack two sections of the same background.
- **Micro-interactions:** Smooth hover lifts on cards (`translateY(-4px)`), underline animations on links, subtle scale on buttons.
- **Numbers and stats:** Always display key metrics prominently — they signal credibility and authority.
- **Testimonials:** Use large pull-quote format with real-looking names, roles, and company. Add a subtle card with border and shadow.
- **CTAs:** Primary button should have gradient background, subtle glow shadow, and clear hover state. Never flat solid color alone.
- **Footer:** Rich footer with columns, subtle top border, small legal text. Never a one-liner footer.
- **Loading feel:** Add `opacity: 0; animation: fadeIn 0.6s ease forwards;` to sections for a polished entrance feel.

## Anti-Generic Guardrails
- **Colors:** Never use default Tailwind palette (indigo-500, blue-600, etc.). Pick a custom brand color and derive from it.
- **Shadows:** Never use flat `shadow-md`. Use layered, color-tinted shadows with low opacity.
- **Typography:** Never use the same font for headings and body. Pair a display/serif with a clean sans. Apply tight tracking (`-0.03em`) on large headings, generous line-height (`1.7`) on body.
- **Gradients:** Layer multiple radial gradients. Add grain/texture via SVG noise filter for depth.
- **Animations:** Only animate `transform` and `opacity`. Never `transition-all`. Use spring-style easing.
- **Interactive states:** Every clickable element needs hover, focus-visible, and active states. No exceptions.
- **Images:** Add a gradient overlay (`bg-gradient-to-t from-black/60`) and a color treatment layer with `mix-blend-multiply`.
- **Spacing:** Use intentional, consistent spacing tokens — not random Tailwind steps.
- **Depth:** Surfaces should have a layering system (base → elevated → floating), not all sit at the same z-plane.
- **Fonts:** Always load from Google Fonts. Preferred pairings: Playfair Display + Inter, Fraunces + DM Sans, Cormorant Garamond + Neue Haas Grotesk.
- **Borders:** Use `border-white/10` or `border-black/8` for subtle separators. Never hard `border-gray-200` on premium dark designs.
- **Noise texture:** Add an SVG feTurbulence grain filter as a pseudo-element overlay on hero sections for depth and richness.

## Hard Rules
- Do not add sections, features, or content not in the reference
- Do not "improve" a reference design — match it
- Do not stop after one screenshot pass
- Do not use `transition-all`
- Do not use default Tailwind blue/indigo as primary color
- Do not use system fonts — always load a custom Google Font pair
- Do not make buttons without hover AND active states
- Do not leave any section without intentional spacing above and below
