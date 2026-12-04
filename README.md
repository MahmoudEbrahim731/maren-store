# MAREN — Men's Streetwear, Sportswear & Casual Apparel

MAREN is a pure HTML5, CSS3, and Vanilla JavaScript front-end e-commerce web application built for **Alexandria University — Faculty of Computers and Data Science (Web Programming, Fall 2026)**.

The root landing page (`index.html`) faithfully recreates the provided Figma Community reference (`1280 × 4888`, Dark & Light themes) while adapting copy and imagery to **MAREN**, an Alexandria, Egypt men's apparel studio built across **Streetwear**, **Sportswear**, and **Casual** essentials. Seven additional custom-designed pages complete the multi-page storefront.

---

## Key Features

- **Zero Frameworks / Zero CDNs:** Built strictly with pure HTML5, CSS3 (custom properties, Flexbox, Grid), Vanilla ES6+ JavaScript, local `.woff2` fonts, local SVG icons, and local `.jpg`/`.png` photography.
- **Pixel-Matched Light & Dark Themes:** Supports `?theme=light` and `?theme=dark` URL overrides, `localStorage` persistence (`maren_theme`), OS `prefers-color-scheme`, and a theme toggle button across inner pages.
- **Men's Catalog (`shop.html`):** Live search, 7-category filtering (`Sweatshirts`, `Jackets`, `Sneakers`, `Sportswear`, `Jeans`, `Sweatpants`, `T-Shirts & Caps`), Plain/Solid vs. Printed/Graphic filtering, size chips (`S`–`XXL`), color swatches with live card photo switching, max-price slider, sorting, wishlist-only view, and Quick Add.
- **Garment Details (`product.html`):** Multi-angle image gallery, color swatches, interactive `S`–`XXL` size selector, accessible Size Guide modal, fabric/fit/care specifications, and "Complete the Fit" pairings.
- **Shopping Bag & Checkout (`cart.html`, `checkout.html`):** Persistent cart counter (`[data-cart-count]`) across all 8 pages, inline size & quantity updates, promo codes (`FIT15` for 15% off, `MAREN10` for 10% off), shipping threshold calculation (free over `$200`), validated checkout form, and demo order history stored in `localStorage`.
- **Brand Story & Customer Portal (`about.html`, `login.html`, `register.html`):** Craftsmanship overview, validated stylist contact form, accessible registration/login forms with password visibility toggles, and active member session view.

---

## Project Structure

```text
├── index.html                  # Figma-matched landing page (1280x4888 desktop + responsive)
├── shop.html                   # Men's catalog, live search, filters, sorting, wishlist
├── product.html                # Garment details, multi-angle gallery, size guide, add to bag
├── cart.html                   # Shopping bag, promo code (FIT15 / MAREN10), totals
├── checkout.html               # Validated shipping & demo payment, order confirmation
├── about.html                  # Brand story, 3 menswear lines, validated contact form
├── login.html                  # Customer sign-in & active member order history
├── register.html               # Customer registration with password confirmation
├── css/
│   ├── main.css                # Local fonts, Light/Dark CSS variables, reset, print styles
│   ├── components.css          # Header, footer, product cards, buttons, forms, toasts
│   └── pages.css               # Exact Figma landing layout + inner page grids & breakpoints
├── js/
│   ├── theme.js                # Theme resolution (?theme=, localStorage, prefers-color-scheme)
│   ├── data.js                 # 64-piece menswear catalog (8 sections), promo codes, reviews, Alexandria boutiques
│   ├── store.js                # localStorage persistence (cart, wishlist, orders, session)
│   ├── navigation.js           # Smooth anchor scrolling & responsive mobile menu toggle
│   ├── interactions.js         # Hero down-arrow scroll, FAQ accordion, testimonial carousel, boutique switcher
│   ├── shop.js                 # Catalog filtering, sorting, wishlist, quick add
│   ├── product.js              # Gallery switcher, size guide modal, add to bag
│   ├── cart.js                 # Cart math, promo codes, checkout validation & confirmation
│   ├── auth.js                 # Login, registration, password toggles, contact form
│   └── main.js                 # Application bootstrapper
└── assets/
    ├── fonts/                  # Local WOFF2 typography files
    ├── icons/                  # Local Figma SVG icons (dark & light variants)
    └── images/                 # Local menswear photography
```

---

## Running Locally

Because all fonts, icons, images, styles, and scripts are stored locally without a build step, you can run the project in either of two ways:

1. **Direct Browser Open:** Open `index.html` directly in Chrome, Edge, or Firefox (`file:///.../index.html`).
2. **Local Static Server (Recommended):**
   ```bash
   python -m http.server 8080
   ```
   Then open:
   - **Landing Page (Dark Theme):** `http://localhost:8080/index.html?theme=dark`
   - **Landing Page (Light Theme):** `http://localhost:8080/index.html?theme=light`
   - **Men's Catalog:** `http://localhost:8080/shop.html`
   - **Sample Product:** `http://localhost:8080/product.html?id=maren-plain-hoodie`
   - **Shopping Bag & Checkout:** `http://localhost:8080/cart.html` / `http://localhost:8080/checkout.html`
   - **About & Contact:** `http://localhost:8080/about.html`
   - **Member Login & Register:** `http://localhost:8080/login.html` / `http://localhost:8080/register.html`
