# MAREN — Men's Streetwear, Sportswear & Casual Apparel (Full-Stack)

**MAREN** is a full-stack e-commerce web application built for **Alexandria University — Faculty of Computers and Data Science (Web Programming, Fall 2026)**.

Originally designed around a pixel-matched Figma reference (`1280 × 4888`, Dark & Light themes) for an Alexandria, Egypt men's apparel studio, Phase 2 upgrades the entire storefront to a **Node.js, Express, MongoDB, and Mongoose** backend connected dynamically to pure **HTML5, CSS3, and Vanilla JavaScript (`fetch()`)** pages with full inventory CRUD and persistent order management.

---

## Key Features

- **Full-Stack Persistence (MongoDB + Mongoose):** All **64 MAREN products** across **8 categories** (`Sweatshirts`, `Jackets`, `Sneakers`, `Sportswear`, `Jeans`, `Sweatpants`, `T-Shirts`, `Caps` — 4 Plain/Solid + 4 Graphic Print per section) and all customer orders persist in MongoDB across server restarts.
- **Figma-Exact Landing Page (`frontend/index.html`):** Preserves the exact `1280 × 4888` desktop layout, responsive breakpoints, FAQ accordion, Testimonials carousel, Alexandria Boutique switcher, and Dark/Light themes while dynamically hydrating the 4 Category Showcase cards from `GET /api/products?featured=true`.
- **Dynamic Catalog & Garment Details (`shop.html`, `product.html`):** Live API filtering (`?category=`, `?style=`, `?q=`, `?size=`, `?color=`, `?maxPrice=`, `?sort=`), multi-colorway swatches, multi-angle galleries, category-aware sizing (`EU 40–45` for Sneakers, `Adjustable` for Caps, `Waist 28–36` for Jeans, `S–XXL` for Apparel), Size Guide modal, and graceful `400`/`404` error handling.
- **Inventory CRUD Dashboard (`manage.html`):** Full Create, Read, Update, and Delete interface backed by `/api/products` with inline validation and accessible delete confirmation modal.
- **Shopping Bag & Checkout (`cart.html`, `checkout.html`):** Live MongoDB price hydration, case-insensitive promo codes (`WEB` 20% off, `PROJECT` 25% off, `WEB50` 10% off, `FIT15` 15% off, `MAREN10` 10% off), shipping threshold calculation (free standard shipping over `$200`), and server-verified order creation (`POST /api/orders`) returning `MRN-XXXXXX` confirmation receipts.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Front-End** | HTML5, CSS3 (Custom Properties, Grid, Flexbox, Dark/Light Themes), Vanilla ES6+ JavaScript (`fetch()` API, `localStorage`), local `.woff2` fonts & SVG icons |
| **Back-End** | Node.js, Express.js (`cors`, `dotenv`, static asset serving) |
| **Database & ODM** | MongoDB, Mongoose (`Product` & `Order` schemas with validation) |
| **Dev Tooling** | `nodemon` (`npm run dev`), `seed.js` (`npm run seed`) |

---

## Project Structure

```text
├── .gitignore                        # Excludes node_modules/, .env, logs, and local archives
├── README.md                         # Project documentation, setup, API reference & screenshots
├── TEAM-CONTRIBUTIONS.md             # Team contribution ledger (Phase 1 & Phase 2)
├── backend/
│   ├── package.json                  # Express, Mongoose, cors, dotenv, nodemon ("seed", "dev", "start")
│   ├── .env.example                  # Template environment variables (PORT, MONGO_URI)
│   ├── server.js                     # Express REST API + serves ../frontend statically at /
│   ├── data.js                       # Extracted 64-piece MAREN seed catalog & promo rates
│   ├── seed.js                       # Idempotent MongoDB seeder (deleteMany + insertMany)
│   └── models/
│       ├── Product.js                # Mongoose schema for `products` collection
│       └── Order.js                  # Mongoose schema for `orders` collection
├── frontend/
│   ├── index.html                    # Landing page (Dark & Light Figma frames)
│   ├── shop.html                     # 8-section catalog & dynamic API filters
│   ├── product.html                  # Single product view (?id=<ObjectId>)
│   ├── manage.html                   # Full Product CRUD admin manager
│   ├── cart.html                     # Shopping bag & promo code validation
│   ├── checkout.html                 # Shipping/payment validation & POST /api/orders
│   ├── about.html                    # Brand story & contact form
│   ├── login.html & register.html    # Member portal & session order history
│   ├── css/                          # main.css, components.css, pages.css
│   ├── js/                           # api.js, theme.js, store.js, navigation.js, interactions.js, shop.js, product.js, manage.js, cart.js, auth.js, main.js
│   └── assets/                       # Local WOFF2 fonts, dark/light SVG icons, and 547 product images
└── docs/
    └── screenshots/                  # Dark & Light theme verification screenshots
```

---

## How to Run Locally

### 1. Prerequisites
- **Node.js** (`v18+` recommended) and **npm**
- **MongoDB** running locally on `127.0.0.1:27017` (or a MongoDB Atlas connection string)

### 2. Environment Variables
Create `backend/.env` from `backend/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/maren_db
```

### 3. Install, Seed & Start

```bash
cd backend
npm install
npm run seed
npm run dev
```

Expected `npm run seed` output:
```text
Seeded 64 MAREN products into MongoDB (mongodb://127.0.0.1:27017/maren_db).
```

Open **`http://localhost:5000`** in your browser:
- **Landing Page (Dark / Light):** `http://localhost:5000/index.html?theme=dark` · `http://localhost:5000/index.html?theme=light`
- **Catalog:** `http://localhost:5000/shop.html`
- **Inventory Manager (CRUD):** `http://localhost:5000/manage.html`
- **Bag & Checkout:** `http://localhost:5000/cart.html` · `http://localhost:5000/checkout.html`

---

## REST API Routes (`backend/server.js`)

| Method | Endpoint | Description | Responses |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/products` | List products with optional query filters: `?category=`, `?style=`, `?q=`, `?size=`, `?color=`, `?maxPrice=`, `?featured=true`, `?sort=` | `200 OK` `{ count, products }` |
| `GET` | `/api/products/:id` | Fetch a single product by MongoDB `ObjectId` | `200 OK` · `400` invalid ObjectId · `404` not found |
| `POST` | `/api/products` | Create a new product document (validates required fields, auto-generates SKU/defaults if omitted) | `201 Created` · `400` validation / duplicate SKU error |
| `PUT` | `/api/products/:id` | Update an existing product with Mongoose validators (`{ new: true, runValidators: true }`) | `200 OK` · `400` invalid ObjectId or fields · `404` not found |
| `DELETE` | `/api/products/:id` | Permanently delete a product from MongoDB | `200 OK` · `400` invalid ObjectId · `404` not found |
| `GET` | `/api/orders` | List all submitted orders sorted newest first (optional `?email=` filter) | `200 OK` `{ count, orders }` |
| `POST` | `/api/orders` | Validate customer/shipping fields and cart items against live MongoDB prices, apply promo code (`WEB`, `PROJECT`, `WEB50`, `FIT15`, `MAREN10`), compute totals, and persist order | `201 Created` `{ orderNumber, totalAmount, ... }` · `400` missing/invalid data |

---

## Team Members & Contributions

Sourced and synced with [TEAM-CONTRIBUTIONS.md](TEAM-CONTRIBUTIONS.md):

| Team Member | Student ID | Main Contributions (Phase 1 & Phase 2) |
| :--- | :--- | :--- |
| **Mahmoud Ibrahim Hassan Yousef** | `2402248037` | Product Details page (`product.html`, `product.js`), single-item `fetch()` via `GET /api/products/:id`, gallery/colorway switcher, and Light/Dark theme system (`theme.js`) |
| **Mohamed Ahmed Mohamed Hafez** | `2402245755` | MongoDB & Mongoose models (`Product.js`, `Order.js` with `required` validations), 64-product dataset (`backend/data.js`), and idempotent database seeding (`seed.js`) |
| **Youssef Ayman Mohamed** | `2403247045` | Shop Catalog page (`shop.html`, `shop.js`), multi-filter & search UI, and dynamic `GET /api/products` filtering |
| **Omar Mohamed Abdelkader** | `2403243953` | Figma-matched Landing Page (`index.html`, `interactions.js`), Express REST API server (`backend/server.js`), and static/API routing |
| **Abanoub Safwat** | `2403049306` | Product Management CRUD dashboard (`manage.html`, `manage.js`), inventory search, Orders viewer tab, and `POST`/`PUT`/`DELETE /api/products` |
| **Fares Shreen** | `2403242102` | Cart & Checkout pages (`cart.html`, `checkout.html`, `cart.js`), promo code calculation, and persistent order API (`POST /api/orders`, `GET /api/orders`) |
| **Ziad Mohamed Mahmoud Fawzy Amin Hassan** | `2403249850` | About, Login, and Register pages (`about.html`, `login.html`, `register.html`, `auth.js`), shared `fetch()` client (`api.js`), QA testing, and documentation |

---

## Screenshots (Dark & Light Themes)

### Landing Page (`index.html`)
| Dark Theme | Light Theme |
| :---: | :---: |
| ![MAREN Landing Dark](docs/screenshots/landing-dark.png) | ![MAREN Landing Light](docs/screenshots/landing-light.png) |

### Men's Catalog (`shop.html`)
| Dark Theme | Light Theme |
| :---: | :---: |
| ![MAREN Shop Dark](docs/screenshots/shop-dark.png) | ![MAREN Shop Light](docs/screenshots/shop-light.png) |

### Garment Details (`product.html`)
| Dark Theme | Light Theme |
| :---: | :---: |
| ![MAREN Product Dark](docs/screenshots/product-dark.png) | ![MAREN Product Light](docs/screenshots/product-light.png) |

### Inventory Manager (`manage.html`)
| Dark Theme | Light Theme |
| :---: | :---: |
| ![MAREN Manage Dark](docs/screenshots/manage-dark.png) | ![MAREN Manage Light](docs/screenshots/manage-light.png) |

### Checkout (`checkout.html`)
| Dark Theme | Light Theme |
| :---: | :---: |
| ![MAREN Checkout Dark](docs/screenshots/checkout-dark.png) | ![MAREN Checkout Light](docs/screenshots/checkout-light.png) |
