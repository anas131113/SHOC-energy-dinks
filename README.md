# SHOC Energy Drink — Functional Static Website

Complete working front-end website for SHOC Energy Drink, ready to deploy on Netlify.

## 📁 Project Structure

```
├── index.html                    # Login page (renamed from login.html)
├── list-products.html           # Products page (shop)
├── confirmation-commande.html   # Checkout/confirmation page
├── style.css                    # Shared stylesheet
├── script.js                    # Shared JavaScript (auth, cart, nav)
└── README.md                    # This file
```

## 🚀 Features

### Authentication System
- **Valid users:**
  - Email: `ahmed@gmail.com` | Password: `ahmed123`
  - Email: `aziz@gmail.com` | Password: `aziz123`
- Login state saved in `localStorage`
- Auto-redirect if not logged in
- Logout functionality

### Shopping Cart
- Add products with quantity (1-10)
- Cart persists in `localStorage`
- Real-time cart badge updates
- Checkout with price calculations

### Product Catalog
- **Energy Drinks** section (6 flavors)
- **Merchandise** section (shirts, caps, accessories)
- Quantity steppers (+/−)
- Responsive product cards

### Checkout Page
- Form validation (name, email, phone, address)
- Real-time error messages
- Order summary with calculated totals
- Empty cart detection
- Success confirmation screen

### Responsive Design
- Mobile-friendly navbar with hamburger menu
- Adaptive layouts for all screen sizes
- Touch-optimized interactions

## 🎨 Design

- **Brand colors:** `#1B1B1B` (background), `#C0FF66` (lime accent)
- **Fonts:** Poppins (headings), Inter (body)
- **All assets:** Embedded as base64 (no external files needed)

## 🌐 Deployment

### Netlify (Recommended)
1. Drag and drop the entire folder into Netlify
2. No build configuration needed
3. Works immediately

### Local Testing
Simply open `index.html` in any modern browser.

## 📝 localStorage Keys

- `shoc_session` → `{ email, name }` or `null`
- `shoc_cart` → Array of `{ id, name, price, qty, img }`

## 🔒 Pages

1. **index.html** — Login required to access site
2. **list-products.html** — Browse and add products (auth required)
3. **confirmation-commande.html** — Complete order (auth required)

---

**© 2024 SHOC Energy. All rights reserved.**
