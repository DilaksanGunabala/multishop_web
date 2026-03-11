# MultiShop Marketplace

A **fully dynamic multi-shop product browsing website** powered by **Firebase Firestore** — zero hard-coded data. Every shop, category, and product is fetched live from your Firestore database.

---

## Features

| Area | Details |
|------|---------|
| **Dynamic Data** | All shops, categories, and products loaded from Firestore at runtime |
| **Full Routing** | Home → Shop → Category → Product with breadcrumb navigation |
| **Product Search** | Global search across all products by name/description |
| **Filtering & Sort** | Sort by price or name; filter by max price on category pages |
| **Product Gallery** | Multi-image support with thumbnail navigation |
| **Reviews** | Star ratings and customer reviews per product |
| **Admin Dashboard** | Add/delete shops, categories, and products without touching code |
| **Responsive** | Optimized for desktop, tablet, and mobile |
| **Firebase Hosting** | One-command deployment to a public URL |

---

## Project Structure

```
multishop/
├── public/                  # Static assets served by Vite
├── scripts/
│   └── seed-firestore.js    # Populate Firestore with sample data
├── src/
│   ├── assets/              # Images, icons
│   ├── components/          # Reusable UI components
│   │   ├── Breadcrumbs.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── EmptyState.jsx
│   │   ├── ErrorState.jsx
│   │   ├── Layout.jsx
│   │   ├── Loader.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ShopCard.jsx
│   │   └── StarRating.jsx
│   ├── pages/               # Route-level page components
│   │   ├── AdminPage.jsx
│   │   ├── CategoryPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── NotFoundPage.jsx
│   │   ├── ProductPage.jsx
│   │   ├── SearchResultsPage.jsx
│   │   └── ShopPage.jsx
│   ├── services/            # Firestore data-fetching layer
│   │   ├── firestoreService.js
│   │   └── useFirestore.js
│   ├── styles/
│   │   └── global.css
│   ├── App.jsx
│   ├── firebase.js          # Firebase init (reads .env)
│   └── main.jsx             # React entry point
├── .env.example             # Template for environment variables
├── .gitignore
├── firebase.json            # Firebase Hosting + Firestore config
├── firestore.rules          # Security rules
├── firestore.indexes.json
├── package.json
├── vite.config.js
└── README.md
```

---

## Firestore Data Model

```
shops (collection)
  ├── id          (auto-generated)
  ├── name        (string)
  ├── logo_url    (string)
  └── description (string)

categories (collection)
  ├── id       (auto-generated)
  ├── name     (string)
  └── shop_id  (string — references shops/{id})

products (collection)
  ├── id           (auto-generated)
  ├── name         (string)
  ├── price        (number)
  ├── image_url    (string)
  ├── images       (array of strings — optional, for multi-image gallery)
  ├── description  (string)
  └── category_id  (string — references categories/{id})

reviews (collection)
  ├── id          (auto-generated)
  ├── product_id  (string)
  ├── user_id     (string)
  ├── user_name   (string)
  ├── rating      (number, 1–5)
  ├── text        (string)
  └── created_at  (timestamp)
```

---

## Quick Start

### 1. Prerequisites

- **Node.js** ≥ 18
- A **Firebase project** with Firestore enabled
- **Firebase CLI**: `npm install -g firebase-tools`

### 2. Clone & Install

```bash
cd multishop
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Open `.env` and fill in your Firebase project credentials (find them in Firebase Console → Project Settings → General → Your apps → Web app config).

### 4. Seed Sample Data (Optional)

Download your **service account key** from Firebase Console → Project Settings → Service Accounts → Generate new private key. Save it as `serviceAccountKey.json` in the project root, then:

```bash
npm run seed
```

This creates 3 sample shops, 12 categories, and ~20 products.

### 5. Run Locally

```bash
npm run dev
```

Open http://localhost:5173 — you should see shops loaded from Firestore.

### 6. Deploy to Firebase Hosting

```bash
npm run build
firebase login
firebase init hosting   # select your project, set "dist" as public dir, configure as SPA
firebase deploy
```

Your site is now live at `https://your-project-id.web.app`.

---

## Admin Dashboard

Navigate to `/admin` in the browser. From there you can:

- **Add/Delete Shops** — provide name, logo URL, and description
- **Add/Delete Categories** — select a shop first, then add categories
- **Add/Delete Products** — select a category first, then add products with name, price, image URL, and description

All changes are written to Firestore immediately and reflected on the public-facing pages.

> **Note:** The admin page currently has no authentication gate. To restrict access, enable Firebase Authentication and wrap the admin route in an auth guard (the Firestore rules already require authentication for writes).

---

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `VITE_FIREBASE_API_KEY` | Firebase Web API key |
| `VITE_FIREBASE_AUTH_DOMAIN` | Auth domain (usually `{project}.firebaseapp.com`) |
| `VITE_FIREBASE_PROJECT_ID` | Your Firebase project ID |
| `VITE_FIREBASE_STORAGE_BUCKET` | Storage bucket |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | Messaging sender ID |
| `VITE_FIREBASE_APP_ID` | Firebase app ID |
| `VITE_COLLECTION_SHOPS` | Firestore collection name for shops (default: `shops`) |
| `VITE_COLLECTION_CATEGORIES` | Firestore collection name for categories (default: `categories`) |
| `VITE_COLLECTION_PRODUCTS` | Firestore collection name for products (default: `products`) |

---

## Customization

- **Styling**: Edit `src/styles/global.css` — all design tokens are CSS custom properties at the top.
- **Collection Names**: Change via environment variables — no code edits needed.
- **Add Fields**: Add any fields to Firestore documents; they'll be available in the fetched objects automatically.
- **Authentication**: Uncomment and configure Firebase Auth in `firebase.js`; add a login page and protect the admin route.

---

## License

MIT
