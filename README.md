# Doorstep

A full-stack e-commerce store built with the MERN stack — React frontend, Express/MongoDB backend, Redux cart, JWT auth, Cloudinary image hosting and Razorpay payments.

---

## Stack

| Layer | Tech |
|---|---|
| Frontend | React 19, React Router 7, Redux Toolkit, react-redux |
| Build | Create React App (`react-scripts` 5) |
| Backend | Node, Express, Mongoose |
| Database | MongoDB |
| Auth | JWT (`jsonwebtoken`) + bcrypt password hashing |
| Uploads | Multer → Cloudinary |
| Email | Nodemailer |
| Payments | Razorpay |

---

## Project structure

```
project1/
├── package.json            # root — runs both apps together via concurrently
├── backend/
│   ├── index.js            # express app, route mounting, server start
│   ├── seed.js             # wipes + repopulates the database with demo data
│   ├── .env.example        # copy to .env and fill in
│   ├── config/             # db connection, cloudinary config
│   ├── model/              # Mongoose schemas: user, Products, Order
│   ├── controller/         # auth, product, order, payment, analytics logic
│   ├── routes/             # express routers, one per resource
│   ├── middleware/         # protect (JWT) and admin (role check)
│   └── utils/              # sendMail
└── frontend/my-app/
    └── src/
        ├── App.jsx         # routes
        ├── index.js        # entry: Redux Provider + AuthProvider
        ├── components/     # Navbar, Footer, ProductCard
        ├── pages/          # one file per route
        ├── admin/          # AdminDashboard
        ├── context/        # Authcontext (user session)
        ├── redux/          # store + cartSlice
        ├── styles/         # global, navbar, footer, product CSS
        └── utils/api.js    # authFetch helper, formatters
```

Most pages keep their CSS in the same file as a `<style>` block, since it isn't shared. Only the four genuinely shared stylesheets live in `styles/`.

---

## Getting started

### Prerequisites

- Node 18 or newer
- MongoDB running locally, or a MongoDB Atlas connection string

### 1. Install dependencies

```bash
npm install                      # root (concurrently)
cd backend && npm install
cd ../frontend/my-app && npm install
```

### 2. Configure environment

```bash
cd backend
cp .env.example .env
```

Then fill in `.env`. At minimum you need `MONGO_URI` and `JWT_SECRET` to start the server. Email, Cloudinary and Razorpay keys are only needed for those specific features.

### 3. Seed the database (optional but recommended)

```bash
cd backend
npm run seed
```

This gives you demo products, users and orders so the shop isn't empty.

> **Warning:** `seed.js` deletes all existing users, products and orders before inserting. Never run it against a database you care about.

**Seeded accounts** — all use the password `password123`:

| Email | Role |
|---|---|
| `admin@doorstep.com` | admin |
| `shristi@example.com` | user |
| `rahul@example.com` | user |
| `aisha@example.com` | user |

### 4. Run it

From the project root, to start both servers at once:

```bash
npm run dev
```

- Frontend → http://localhost:3000
- Backend → http://localhost:5001

Or run them separately with `npm run dev:server` and `npm run dev:client`.

API calls from React use relative paths (`/api/...`); the `"proxy"` field in `frontend/my-app/package.json` forwards them to port 5001 in development.

---

## Scripts

**Root**

| Command | What it does |
|---|---|
| `npm run dev` | Runs backend and frontend together |
| `npm run dev:server` | Backend only (nodemon) |
| `npm run dev:client` | Frontend only |
| `npm run build` | Production build of the React app |

**Backend** (`cd backend`)

| Command | What it does |
|---|---|
| `npm run dev` | Start with nodemon (auto-restart) |
| `npm start` | Start once with node |
| `npm run seed` | Reset and repopulate the database |

---

## Routes

### Frontend

| Path | Page | Access |
|---|---|---|
| `/` | Home — hero + featured products | public |
| `/shop` | Product grid with search, category filter, sorting | public |
| `/product/:id` | Product detail, quantity picker, add to cart | public |
| `/cart` | Cart with quantity controls and order summary | public |
| `/checkout` | Address, payment method, place order | signed in |
| `/orders` | Order history | signed in |
| `/track-order` | Look up an order by ID | signed in |
| `/profile` | Account details, recent orders, logout | signed in |
| `/admin` | Dashboard — stats and order management | admin only |
| `/login`, `/register` | Auth | public |
| `/shipping`, `/returns`, `/disclaimer`, `/contact` | Policy and contact pages | public |
| `*` | 404 | public |

### API

All prefixed with `/api`. 🔒 = requires a valid JWT, 👑 = admin only.

**Auth** — `/api/auth`

| Method | Path | Purpose |
|---|---|---|
| POST | `/register` | Create an account, returns user + token |
| POST | `/login` | Sign in, returns user + token |
| GET | `/users` | 🔒👑 List all users |

**Products** — `/api/product`

| Method | Path | Purpose |
|---|---|---|
| GET | `/` | All products |
| GET | `/:id` | Single product |
| POST | `/` | 🔒👑 Create (multipart, `image` field) |
| PUT | `/:id` | 🔒👑 Update |
| DELETE | `/:id` | 🔒👑 Delete |

**Orders** — `/api/order`

| Method | Path | Purpose |
|---|---|---|
| POST | `/` | 🔒 Place an order |
| GET | `/` | 🔒👑 All orders |
| GET | `/myorder` | 🔒 The signed-in user's orders |
| PUT | `/:id/status` | 🔒👑 Update status (pending / shipped / delivered) |

**Payments** — `/api/payment`

| Method | Path | Purpose |
|---|---|---|
| POST | `/order` | 🔒 Create a Razorpay order |
| POST | `/verify` | 🔒 Verify the payment signature |

**Analytics** — `/api/analytics`

| Method | Path | Purpose |
|---|---|---|
| GET | `/` | 🔒👑 Revenue, order, product and customer totals |

Authenticated requests need an `Authorization: Bearer <token>` header. On the frontend, `src/utils/api.js` `authFetch()` attaches this automatically from the session in `localStorage`.

---

## Payments

Checkout offers three methods:

1. **Cash on delivery** — places the order with `paymentId: "COD"`.
2. **Card / UPI / Netbanking** — creates a Razorpay order server-side, opens the Razorpay checkout widget, then places the order. Requires real Razorpay credentials in `.env`.
3. **Test payment** — bypasses Razorpay entirely and places the order with a `TEST_` reference. For development only.

---

## Known limitations

Things that are deliberately incomplete or need attention before this handles real customers:

- **Order totals are trusted from the client.** `createOrder` accepts `totalAmount` from the request body without recalculating it from product prices. A modified request could underpay. Totals should be computed server-side.
- **Payment verification is currently done in the browser.** `Checkout.jsx` checks that Razorpay's response fields are present, but the real HMAC signature check (`POST /api/payment/verify`, already implemented) is not being called. Switch back to it before taking real payments.
- **The "Test payment" option is visible to everyone.** It should be hidden outside development.
- **OTP is emailed at registration but never verified.** `registerUser` sends a code and then signs the user in regardless; there's no verification screen and the `verified` field on the user model is unused.
- **The JWT is stored in `localStorage`**, which is readable by any script on the page.
- **CORS origins in `backend/index.js` contain typos** (`localhoast`, `127.0.0.3000`), so only `FRONTEND_URL` is actually matching.
- **No automated tests.**
- **Policy page content is placeholder text** — delivery charges, return windows, support email and phone are invented and must be replaced with real terms.
- **Admin dashboard is read-mostly** — it shows stats and updates order status, but there's no product management UI despite the API supporting it.

---

## License

ISC
