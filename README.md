# PREMIUM LEATHER — Luxury Leather Jackets & Goods (React + Vite)

A responsive, luxury e-commerce frontend for **PREMIUM LEATHER**, built with React, Vite, React Router DOM, and Tailwind CSS.

---

## Tech Stack

- **React 19** (`react`, `react-dom`)
- **Vite 8** (`vite`, `@vitejs/plugin-react`)
- **React Router DOM 7** (`react-router-dom`)
- **Tailwind CSS 3** (`tailwindcss`, `postcss`, `autoprefixer`)
- **Lucide React** (`lucide-react`)

---

## Project Structure

```text
public/
  images/                  # Editorial & studio product photography
src/
  components/
    AnnouncementBar/       # Top rotating offer bar across all pages
    Dropdown/              # Shared dropdown helpers
    Footer/                # Deep-black luxury footer with social icons
    Navbar/                # Responsive navbar with simple vertical dropdowns & utility icons
    ProductCard/           # Reusable product card with wishlist & Add to Bag
  context/
    StoreContext.jsx       # Cart, wishlist, and toast state (persisted in localStorage)
  data/
    navigation.js          # Editable navbar tabs & dropdown categories
    products.js            # Homepage featured jackets, new arrivals & leather goods
    menLeatherCatalog.js   # 10 Men's Leather products across 4 categories
    womenLeatherCatalog.js # 10 Women's Leather products across 6 categories
    leatherGoodsCatalog.js # Leather Goods catalog (Handbags, Wallets, Belts, Travel, Cardholders)
    mockAccountData.js     # Placeholder customer profile, orders & US addresses
    siteConfig.js          # Footer columns & configurable social links
  pages/
    Home/                  # Luxury homepage with 5-image Men & Women lookbook grid
    MenLeather/            # Men's Leather direct 3-col product grid & category filtering
    WomenLeather/          # Women's Leather direct 3-col product grid & category filtering
    LeatherGoods/          # Leather Goods direct 3-col product grid & category filtering
    ProductDetails/        # Dynamic /product/:id page with gallery, size chart modal & accordions
    CustomJackets/         # 7-step Custom Sizes Jackets configurator with live summary
    Search/                # Catalog search page
    Wishlist/              # Saved wishlist page
    Cart/                  # Shopping bag with quantity controls & summary
    Account/               # 9-screen Auth & My Account Dashboard (Sign In, OTP, Create Account, Overview, Orders, Order Details, Profile, Addresses, Settings)
  routes/
    AppRoutes.jsx          # Centralized React Router configuration
  services/
    mockStoreService.js    # Frontend service abstraction ready for backend API integration
  utils/
    formatters.js          # Currency & category title formatting helpers
```

---

## Routes

| Route | Description |
| :--- | :--- |
| `/` | Homepage (Hero, Leather Jackets, 5-image Men & Women Lookbook Grid, Leather Goods, New Arrivals, Craftsmanship, Newsletter) |
| `/men-leather` | All 10 Men's Leather jackets (3 per row) |
| `/men-leather/:category` | Filtered Men's category (`biker-jackets`, `bomber-jackets`, `cafe-racer-jackets`, `aviator-jackets`) |
| `/women-leather` | All 10 Women's Leather jackets (3 per row) |
| `/women-leather/:category` | Filtered Women's category (`biker-jackets`, `cropped-leather-jackets`, `bomber-jackets`, `moto-jackets`, `cafe-racer-jackets`, `aviator-jackets`) |
| `/leather-goods` | All Leather Goods (3 per row) |
| `/leather-goods/:category` | Filtered Leather Goods (`handbags`, `wallets`, `belts`, `travel-bags`, `cardholders`) |
| `/product/:id` | Reusable dynamic Product Details page with multi-view gallery, color/size selectors, Size Guide modal & accordions |
| `/custom-jackets` | 7-step Custom Sizes Jackets studio with measurement guide & live summary |
| `/search` | Catalog search & gender filter |
| `/wishlist` | Saved wishlist items |
| `/cart` | Shopping bag & order summary |
| `/account` | Customer Auth & My Account Dashboard (Sign In, OTP Verification, Create Account, Overview, My Orders, Order Details, My Profile, My Addresses, Account Settings) |

---

## Running Locally

```powershell
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start the Vite development server
- `npm run build` — Build production assets into `dist/`
- `npm run lint` — Run `oxlint` checks

---

## Current Phase Notes (Frontend Only)

- Product catalogs, cart, wishlist, newsletter, checkout, account profile, and custom jacket requests run on local mock data and `localStorage`.
- Social media links in `src/data/siteConfig.js` use configurable placeholders until official URLs are added.
- Backend API, MongoDB, authentication, and payment processing will be integrated in the next phase.
