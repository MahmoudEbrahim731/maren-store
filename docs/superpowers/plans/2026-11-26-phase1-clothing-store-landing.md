# MAREN Clothing & Fashion Store — Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build `index.html` and its supporting modular CSS/JS/asset architecture as a pixel-perfect pure HTML5/CSS3/Vanilla JS recreation of the Figma reference landing page (`1280 × 4888`, Light & Dark themes) adapted for **MAREN**, a contemporary luxury clothing & fashion e-commerce store.

**Architecture:** Modular vanilla front-end with CSS custom properties (`css/main.css`) driving exact Light (`#f7f7f7`) and Dark (`#23262d`) tokens, shared UI primitives (`css/components.css`), and exact Figma section geometry (`css/pages.css`) paired with responsive tablet/mobile media queries below `1279px`. Vanilla JS modules (`js/theme.js`, `js/data.js`, `js/navigation.js`, `js/interactions.js`, `js/main.js`) handle URL/OS theme resolution, interactive FAQ accordion, testimonial carousel, boutique location switcher, and smooth navigation without altering desktop DOM structure.

**Tech Stack:** Pure HTML5, CSS3 (Custom Properties, Flexbox, Grid, `@media print`), Vanilla ES6+ JavaScript (no frameworks, no build step).

**Spec:** `Web programmiing project phase 1.pdf` and Figma file `m11qS0iU7vrXa47WGmxGv9` (`5:14` Dark Theme, `5:412` Light Theme).

## Global Constraints

- Use ONLY pure HTML5, CSS3, and Vanilla JavaScript (zero React, Vue, Tailwind, Bootstrap, jQuery, or templates).
- Keep the project runnable directly via `index.html` without any build step.
- Exact desktop landing page frame: `1280px × 4888px` (centered canvas on wider viewports, matching Figma exact coordinates).
- Change ONLY text content and photographs to fit the clothing & fashion brand (**MAREN**); preserve exact image container dimensions, layout structure, positioning, spacing, fonts, colors, borders, icons, and shadows.
- Do NOT add sections, remove elements, or add an unprompted visible theme toggle on `index.html`; support `prefers-color-scheme` and `?theme=light` / `?theme=dark` URL query parameters.
- Ensure graceful responsive adaptation on tablet (`<= 1279px`) and mobile (`<= 767px`) without altering desktop (`>= 1280px`) Figma fidelity.

## Review Focus

1. `?theme=light` and `?theme=dark` query parameters vs OS `prefers-color-scheme` — URL parameter must override OS preference immediately on load (avoiding FOUC) and update theme-specific SVG icon variants (`assets/icons/light/*` vs `assets/icons/dark/*`).
2. Desktop viewport width (`1280px` vs `1440px+`) — At `>= 1280px`, `.page-shell` must stay `1280px × 4888px` with `overflow-x: hidden` so peeking boutique images (`left: -344px`, `left: 1173px`) clip cleanly at the frame boundary without causing horizontal scrollbars.
3. FAQ Accordion interaction — Clicking any of the 4 FAQ items smoothly expands its answer while collapsing others, preserving exact `622px` width, `52px` closed height, and `20px` vertical stack rhythm.
4. Testimonial & Boutique Carousels — Clicking next/prev arrows or pagination dots updates visible reviews/boutique slides without breaking the `542 × 229` card dimensions or `663 × 467` showcase frame.
5. Print / Offline safety — All assets reside locally under `assets/images/` and `assets/icons/` (zero temporary Figma URLs), and `@media print` cleanly renders light ink-friendly output.

---

### Task 1: Design Tokens & Modular CSS Architecture

**Files:**
- Create: `css/main.css`
- Create: `css/components.css`
- Create: `css/pages.css`

**Interfaces:**
- Produces: `:root[data-theme="dark"]` and `:root[data-theme="light"]` CSS variables (`--bg-page`, `--text-primary`, `--text-about`, `--text-services`, `--text-faq-answer`, `--accent-gold`, `--badge-frame`, `--badge-text`, `--faq-bg`, `--card-bg`, `--google-badge-bg`, `--google-badge-border`, `--cta-bg`, `--cta-text`, `--cta-btn-bg`, `--cta-btn-text`, `--location-title`, `--location-caption`, `--indicator-bg`), typography classes, and exact desktop `1280×4888` positioning + responsive breakpoints.

- [ ] **Step 1:** Author `css/main.css` with CSS reset, Google Fonts imports (`Playfair Display SC`, `EB Garamond`, `Playfair Display`, `Manrope`, `Raleway`, `Old Standard TT`), Light & Dark theme custom properties matching Figma hex/rgba values verbatim, and `@media print` rules.
- [ ] **Step 2:** Author `css/components.css` for reusable navbar, button, collection card, service pillar item, FAQ accordion item, testimonial card, carousel controls, CTA banner, and footer styles.
- [ ] **Step 3:** Author `css/pages.css` implementing `.landing-canvas` (`width: 1280px; height: 4888px; margin: 0 auto; position: relative; overflow: hidden`) with exact Figma desktop coordinates/dimensions for every section, plus `@media (max-width: 1279px)` and `@media (max-width: 767px)` responsive flow overrides.

---

### Task 2: Brand Assets & Local Media

**Files:**
- Create: `assets/images/hero-banner.png` (`1280×785`)
- Create: `assets/images/cat-tailoring.png` (`254×373`)
- Create: `assets/images/cat-outerwear.png` (`254×373`)
- Create: `assets/images/cat-knitwear.png` (`254×373`)
- Create: `assets/images/cat-footwear.png` (`254×373`)
- Create: `assets/images/atelier-showcase.png` (`471×438`)
- Create: `assets/images/avatar-1.png`, `avatar-2.png`, `avatar-3.png`, `avatar-4.png`
- Create: `assets/images/boutique-main.png` (`663×467`), `boutique-side-1.png` (`663×467`), `boutique-side-2.png` (`451×317`)
- Verify: `assets/icons/dark/*.svg` and `assets/icons/light/*.svg`

- [ ] **Step 1:** Generate editorial clothing & fashion photography matching the exact aspect ratios and lighting mood of each Figma image container.
- [ ] **Step 2:** Verify every local image and SVG file is non-empty and accurately sized.

---

### Task 3: Pixel-Perfect Landing Page (`index.html`)

**Files:**
- Create: `index.html`

**Interfaces:**
- Consumes: `css/main.css`, `css/components.css`, `css/pages.css`, `js/theme.js` (inline/early `<head>` init + module), `js/main.js`.
- Produces: Complete semantic HTML5 landing page matching all 9 Figma bands (Header/Hero, About Us + 35-Years Badge, 4 Portrait Category Cards, 11-Item Atelier Services Grid, Why Choose Us + Image + 4-Item FAQ, Client Testimonials + Carousel, Boutique Locations Showcase, Bottom CTA Banner, Dual-Tone Footer).

- [ ] **Step 1:** Implement `index.html` with early theme initialization script in `<head>` (prevents flash of wrong theme on `?theme=light` or `?theme=dark` or `prefers-color-scheme`) and exact Figma structure/hierarchy.
- [ ] **Step 2:** Populate authentic **MAREN** fashion store copy matching Figma character lengths and line counts.

---

### Task 4: Vanilla JavaScript Modules

**Files:**
- Create: `js/theme.js`
- Create: `js/data.js`
- Create: `js/navigation.js`
- Create: `js/interactions.js`
- Create: `js/main.js`

**Interfaces:**
- `theme.js`: `resolveTheme()` -> `'dark' | 'light'`, `applyTheme(theme)`, `syncThemeIcons(theme)`
- `data.js`: `MAREN_DATA` containing `reviews` (4 pairs / 8 customer reviews), `boutiques` (3 flagship cities: `Aoyama`, `Brera`, `Le Marais`), `faqs`
- `navigation.js`: `initNavigation()` (smooth anchor scroll for `#home`, `#services`, `#about`, `#contact`, `#locations`, header CTA action)
- `interactions.js`: `initFaqAccordion()`, `initTestimonialCarousel()`, `initBoutiqueShowcase()`
- `main.js`: `DOMContentLoaded` bootstrapper wiring all modules cleanly

- [ ] **Step 1:** Implement `js/theme.js` supporting `?theme=light|dark`, `prefers-color-scheme` live listener, and dynamic swapping of theme-dependent SVG `src` attributes (`assets/icons/dark/...` vs `assets/icons/light/...`).
- [ ] **Step 2:** Implement `js/data.js`, `js/navigation.js`, `js/interactions.js`, and `js/main.js` with full error boundaries and keyboard accessibility (`aria-expanded`, Enter/Space triggers).

---

### Task 5: Automated & Visual Verification Against Figma

- [ ] **Step 1:** Serve locally and render `index.html?theme=dark` and `index.html?theme=light` at `1280px` desktop plus `768px` tablet and `390px` mobile viewports.
- [ ] **Step 2:** Inspect computed dimensions (`1280 × 4888`), image natural/rendered sizes, zero broken assets (`complete && naturalWidth > 0`), zero console errors, interactive FAQ/carousel/location switching, and visually compare captured screenshots side-by-side against Figma renders.
