# Quickeee Store

Quickeee Store is a responsive React storefront for browsing curated everyday products, managing a shopping bag and wishlist, applying coupons, completing checkout, and viewing an order confirmation.

The app uses client-side navigation and browser storage, so it runs without a backend or database.

## Features

- Curated product catalogue with category filters
- Text search across product names and brands
- Featured, price, and discount sorting
- Catalogue pagination with 20 products per page
- Product variants and add-to-bag actions
- Persistent shopping bag using `localStorage`
- Persistent wishlist using `localStorage`
- Quantity and variant editing in the bag
- Coupon validation and discount calculation
- Delivery fee calculation
- Checkout form with multiple payment choices
- Saved delivery address selection and new-address entry
- Delivery slot selection
- UPI app selection with validated UPI IDs
- Saved masked cards and validated new-card entry
- Visa, Mastercard, and RuPay card-brand detection
- Net banking quick picks and full bank selection
- Cash on delivery eligibility for orders under ₹5,000
- Remembered last-used payment method
- Mock UPI failure with an explicit retry action
- Mobile fixed final amount and desktop sticky order summary
- Downloadable text receipt and browser-native receipt sharing
- Order confirmation screen
- Responsive layout for mobile, tablet, and desktop
- Shared sticky header and footer across every screen
- Smooth navigation and catalogue scrolling

## Tech Stack

- React 19
- Vite 8
- Tailwind CSS 4
- Lucide React icons
- JavaScript and JSX
- Browser `localStorage` and `sessionStorage`

## Pages and Routes

The app uses the browser History API for client-side navigation:

| Route | Screen |
| --- | --- |
| `/` or `/shop` | Product catalogue |
| `/bag` | Shopping bag |
| `/wishlist` | Saved wishlist |
| `/checkout` | Checkout and payment |
| `/success` | Order confirmation |

Unknown routes are redirected to `/`. The success screen is only shown when a recent order exists in the current browser session.

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Install

```bash
npm install
```

### Development

```bash
npm run dev
```

Vite prints the local development URL in the terminal. The app supports hot module replacement during development.

### Production Build

```bash
npm run build
```

The optimized production files are written to `dist/`.

### Preview the Production Build

```bash
npm run preview
```

Use this to test the generated `dist/` bundle locally.

### Lint

```bash
npm run lint
```

## Project Structure

```text
Quickeee-store/
├── public/
├── src/
│   ├── components/
│   │   ├── BagScreen.jsx
│   │   ├── CheckoutScreen.jsx
│   │   ├── CouponsScreen.jsx
│   │   ├── Header.jsx
│   │   ├── Primitives.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ShopScreen.jsx
│   │   ├── SuccessScreen.jsx
│   │   └── WishlistScreen.jsx
│   ├── context/
│   │   └── ShopContext.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Data and State

### Product Data

Products and coupon definitions are stored in `src/data/products.js`. Product entries contain a name, brand, category, price, original price, available variants, image URL, and display tag.

### Shopping State

`src/context/ShopContext.jsx` owns the shared bag and wishlist state.

- Bag items are saved under `quickeee-bag` in `localStorage`.
- Wishlist items are saved under `quickeee-wishlist` in `localStorage`.
- The latest completed order is saved under `quickeee-order` in `sessionStorage`.

Clearing browser storage resets persisted app data.

### Pricing

The bag calculates:

- Product subtotal
- Original-price savings
- Delivery fee
- Coupon discount
- Final total

Delivery is free for orders of ₹999 or more. Orders below that threshold receive a ₹49 delivery fee.

## Coupon Codes

Coupon definitions are maintained in `src/data/products.js`. The checkout coupon panel validates:

- Coupon code
- Minimum order value
- Coupon type and discount cap

The exact available codes and limits are defined in the product data file.

## Customization

- Update catalogue products or coupon definitions in `src/data/products.js`.
- Change shared navigation and footer behavior in `src/App.jsx`.
- Update the header in `src/components/Header.jsx`.
- Update page-specific layouts in `src/components/*Screen.jsx`.
- Update shared UI primitives in `src/components/Primitives.jsx`.
- Update global Tailwind theme and animations in `src/index.css`.

## Deployment

Build the project with `npm run build`, then deploy the generated `dist/` directory to a static hosting provider.

Because the app uses browser History API routes, configure the host to rewrite unknown paths to `index.html` for direct-route access.

## Browser Support

The app is intended for modern browsers with support for:

- ES modules
- The History API
- `localStorage` and `sessionStorage`
- CSS Grid and Flexbox
