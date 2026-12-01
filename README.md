# SHOPEASY

<div align="center">

[![React](https://img.shields.io/badge/React-19.2-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.2-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![Stripe](https://img.shields.io/badge/Payments-Stripe-635BFF?logo=stripe&logoColor=white)](https://stripe.com/)

</div>

SHOPEASY is a full-stack e-commerce application for browsing products, managing a shopping cart and wishlist, placing orders, and processing payments. It combines a responsive React storefront with an Express REST API and a MySQL database.

The project also includes a role-protected administration area for product, order, customer, analytics, and invoice workflows.

## Project Preview

The repository does not contain recorded application screenshots. The following table showcases the actual category and product artwork currently stored in the project.

| Electronics | Fashion |
|:---:|:---:|
| <img src="frontend/src/assets/Electronics.jpg" alt="Electronics category artwork" width="420"> | <img src="frontend/src/assets/Fashion.jpg" alt="Fashion category artwork" width="420"> |
| **Electronics** | **Fashion** |

| Home and Living | Accessories |
|:---:|:---:|
| <img src="frontend/src/assets/Home and living.jpg" alt="Home and living category artwork" width="420"> | <img src="frontend/src/assets/Accessories.jpg" alt="Accessories category artwork" width="420"> |
| **Home and Living** | **Accessories** |

## Visual Identity

SHOPEASY uses a warm orange accent palette, image-led commerce cards, responsive layouts, Lucide icons, and a dedicated admin interface. The storefront covers discovery, category browsing, product details, authentication, cart, wishlist, checkout, and informational pages. The admin interface uses tables, modal forms, status controls, summary cards, and Recharts visualizations.

## Why It Was Built

SHOPEASY provides a practical implementation of an online shopping workflow, from product discovery through checkout and order management. It is intended for customers who need a straightforward storefront and administrators who need to maintain catalog inventory and monitor sales activity.

## What You Can Do

### Customers

- Browse active products and filter by search text or category.
- View product descriptions, pricing, stock, images, colors, sizes, and specifications.
- Register and sign in with email and password.
- Maintain a persistent cart and update item quantities.
- Save products to a wishlist.
- Place standard orders or complete a Stripe checkout.
- Submit a Rwandan payment request for bank transfer, phone payment, or mobile money.
- View order history and individual order details.
- View contact information and use the contact form interface.

### Administrators

- Manage products, categories, stock quantities, images, colors, sizes, active status, and pricing.
- Upload product images; uploads are limited to image files and 5 MB.
- View and update customer orders and order statuses.
- View registered users.
- Monitor sales trends, top products, revenue by category, low-stock products, and recent orders.
- Open invoices and review analytics.
- Access admin security, settings, help, discounts, and message interfaces.

> The Discounts, Messages, Settings, Security, and Help admin pages are implemented as frontend interfaces. Some data may be mock or local demonstration data and does not yet represent persistent server-backed workflows.

## Technology

| Area | Technology | Version / Detail |
|---|---|---|
| Frontend | React | 19.2.0 |
| Frontend router | React Router DOM | 7.12.0 |
| Frontend build | Vite | 7.2.4 |
| UI icons | Lucide React | 0.562.0 |
| Charts | Recharts | 3.7.0 |
| Styling | Plain CSS | No CSS framework |
| Backend | Node.js, Express | Express 4.18.2 |
| Database | MySQL | `mysql2/promise` 3.2.0 |
| Authentication | JWT, bcrypt | `jsonwebtoken` 9.0.0, `bcrypt` 5.1.0 |
| Validation | Joi | 17.9.2 |
| File uploads | Multer | 2.0.2 |
| Payments | Stripe | 12.10.0 |
| Email | Nodemailer | 8.0.5 |
| Optional SMS | Twilio SDK | Loaded dynamically; add the `twilio` package to use it |
| Configuration | dotenv | 16.0.0 |
| Backend development | Nodemon | 2.0.22 |
| Frontend linting | ESLint | 9.39.1 |

## Project Structure

```text
SHOPEASY/
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/          # Category and product artwork
│   │   ├── components/      # Shared and admin layout components
│   │   ├── context/         # JWT authentication state
│   │   ├── pages/           # Storefront and admin pages
│   │   ├── App.jsx          # Application routes
│   │   ├── api.js           # REST API client
│   │   └── index.css        # Global application styles
│   ├── package.json
│   └── vite.config.js
├── backend/
│   ├── migrations/          # SQL migrations
│   ├── sql/schema.sql       # Initial database schema
│   ├── src/
│   │   ├── config/          # Environment and MySQL pool configuration
│   │   ├── controllers/     # Request and database logic
│   │   ├── middleware/      # JWT roles and error handling
│   │   ├── routes/          # Express API route definitions
│   │   └── services/        # Email and SMS notification services
│   ├── uploads/             # Admin-uploaded product images
│   ├── setup_db.js          # Database initialization script
│   ├── migrate.js           # Payment field migration
│   ├── migrate_add_variations.js
│   ├── create_admin.js
│   └── create_sample_data.js
├── PAYMENT_SETUP.md
├── PRODUCT_DETAILS_GUIDE.md
├── eslint.config.js
└── README.md
```

## Requirements

- Node.js (Node 20 or newer is recommended for Vite 7)
- npm
- MySQL Server
- A modern web browser
- Optional: Stripe test/live account
- Optional: SMTP credentials or Nodemailer-compatible email provider
- Optional: Twilio account and `twilio` package for SMS

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url> SHOPEASY
cd SHOPEASY
```

### 2. Install frontend dependencies

Run from the repository root:

```bash
cd frontend
npm install
```

### 3. Install backend dependencies

Run from the repository root:

```bash
cd backend
npm install
```

### 4. Configure MySQL

Create a database user and grant it access to the `shopeasy` database. The setup script will create the database and tables.

```sql
CREATE USER 'shopeasy_user'@'localhost' IDENTIFIED BY 'replace_with_a_secure_password';
GRANT ALL PRIVILEGES ON shopeasy.* TO 'shopeasy_user'@'localhost';
FLUSH PRIVILEGES;
```

### 5. Configure environment variables

Create `frontend/.env` and `backend/.env`. Do not commit either file.

```dotenv
# backend/.env
DB_HOST=localhost
DB_PORT=3306
DB_USER=shopeasy_user
DB_PASSWORD=replace_with_a_secure_password
DB_NAME=shopeasy
JWT_SECRET=replace_with_a_long_random_secret
PORT=4000
NODE_ENV=development
FRONTEND_ORIGIN=http://localhost:5173

STRIPE_SECRET_KEY=
STRIPE_PUBLISHABLE_KEY=
STRIPE_WEBHOOK_SECRET=

MAIL_SERVICE=gmail
MAIL_FROM=
MAIL_PASSWORD=

# Optional Twilio integration
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_PHONE_NUMBER=
```

```dotenv
# frontend/.env
VITE_API_URL=http://localhost:4000
```

### 6. Initialize the database

Run from `backend/`:

```bash
node setup_db.js
node migrate.js
node migrate_add_variations.js
```

You can create a local administrator and sample analytics data with:

```bash
node create_admin.js
node create_sample_data.js
```

The administrator helper creates `admin@shopeasy.com` with password `admin123`. Change or remove that account before deploying.

The sample-data script can require existing products and may insert sample users or orders for dashboard demonstration.

### 7. Start the application

Start the backend:

```bash
cd backend
npm run dev
```

Start the frontend in a second terminal:

```bash
cd frontend
npm run dev
```

Open the Vite URL shown in the terminal, normally `http://localhost:5173`.

## Environment Variables

### Backend

| Variable | Required | Default | Purpose |
|---|---:|---|---|
| `DB_HOST` | Yes | `localhost` | MySQL server host |
| `DB_PORT` | Yes | `3306` | MySQL server port |
| `DB_USER` | Yes | None | MySQL account used by the API |
| `DB_PASSWORD` | Recommended | Empty | MySQL password |
| `DB_NAME` | Yes | `shopeasy` | MySQL database name |
| `JWT_SECRET` | Yes | `change_this` | JWT signing secret |
| `PORT` | No | `4000` | Express listening port |
| `NODE_ENV` | No | unset | Enables production CORS and email behavior |
| `FRONTEND_ORIGIN` | No | `http://localhost:5173` | Allowed production frontend origin |
| `STRIPE_SECRET_KEY` | For Stripe | Empty | Stripe server secret |
| `STRIPE_PUBLISHABLE_KEY` | For Stripe | Empty | Stripe publishable key returned to the frontend |
| `STRIPE_WEBHOOK_SECRET` | For webhooks | None | Stripe webhook signature secret |
| `MAIL_SERVICE` | For production email | `gmail` | Nodemailer mail service |
| `MAIL_FROM` | For production email | None | Sender email address |
| `MAIL_PASSWORD` | For production email | None | Email provider password or app password |
| `TWILIO_ACCOUNT_SID` | For SMS | None | Twilio account identifier |
| `TWILIO_AUTH_TOKEN` | For SMS | None | Twilio account token |
| `TWILIO_PHONE_NUMBER` | For SMS | None | Twilio sender number |

### Frontend

| Variable | Required | Default | Purpose |
|---|---:|---|---|
| `VITE_API_URL` | No | `http://localhost:4002` | Base URL for backend API requests |

> The backend and frontend defaults do not share the same port. Set `VITE_API_URL` explicitly or change it to match `PORT` in `backend/.env`.

## Database and Storage

MySQL is the primary persistence store. The application creates carts and cart items per user and stores products, orders, order items, wishlists, and users with foreign-key relationships.

Important tables include:

| Table | Purpose |
|---|---|
| `users` | Accounts, bcrypt password hashes, customer/admin roles |
| `products` | Catalog data, inventory, images, variations, and specifications |
| `carts` | One cart per user |
| `cart_items` | Products and quantities in each cart |
| `orders` | Customer totals, statuses, and payment metadata |
| `order_items` | Product, quantity, and unit price snapshots for orders |
| `wishlists` | User/product wishlist relationships |

Product uploads are written to `backend/uploads/` and served from `/uploads`. In production, use persistent storage or an external object store because the local upload directory may be ephemeral.

For existing installations, run the migration scripts after changing the schema. Back up MySQL before applying migrations or updating payment/product fields.

## Authentication and Security

- Passwords are hashed with bcrypt during registration.
- Login issues a seven-day JWT containing user ID, name, email, and role.
- The frontend stores the token in `localStorage`.
- Protected API routes require `Authorization: Bearer <token>`.
- Administrative routes require both authentication and the `admin` role.
- CORS allows localhost ports during development and one configured origin in production.
- Stripe handles card data without card details being stored by this application.
- Rwandan payment processing creates `pending_payment` orders and returns instructions; it does not verify a real external payment itself.

Production considerations:

- Replace the default JWT secret and test administrator password.
- Store secrets outside source control.
- Add server-side expiry and user validation instead of relying only on JWT contents.
- Do not expose production database credentials or Stripe keys.
- Configure HTTPS and the correct production CORS origin.
- Add rate limiting, stronger input validation, security headers, and centralized audit logging for a public deployment.

## API Reference

All JSON APIs are mounted below `/api`. Authentication uses JWT middleware unless otherwise noted.

### Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/auth/register` | Public | Create a customer account |
| `POST` | `/api/auth/login` | Public | Authenticate and receive a JWT |

### Products and Categories

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/products` | Public | List active products; supports `q` and `category` query parameters |
| `GET` | `/api/products/:id` | Public | Retrieve a product |
| `POST` | `/api/products` | Admin | Create a product |
| `PUT` | `/api/products/:id` | Admin | Update a product |
| `DELETE` | `/api/products/:id` | Admin | Delete a product |
| `POST` | `/api/upload` | Admin | Upload a product image |
| `GET` | `/api/categories` | Public | List categories |

### Cart and Wishlist

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/cart` | Authenticated | Retrieve the user's cart |
| `POST` | `/api/cart/items` | Authenticated | Add a product to the cart |
| `PUT` | `/api/cart/items/:itemId` | Authenticated | Update a cart item quantity |
| `DELETE` | `/api/cart/items/:itemId` | Authenticated | Remove a cart item |
| `GET` | `/api/wishlist` | Authenticated | Retrieve wishlist items |
| `POST` | `/api/wishlist` | Authenticated | Add a product to the wishlist |
| `DELETE` | `/api/wishlist/:productId` | Authenticated | Remove a wishlist product |

### Orders

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/orders` | Authenticated | Create an order from the user's cart |
| `GET` | `/api/orders` | Authenticated | List the user's orders |
| `GET` | `/api/orders/:id` | Authenticated owner | Retrieve an order and items |
| `GET` | `/api/orders/admin/all` | Admin | List all orders |
| `GET` | `/api/orders/admin/stats` | Admin | Retrieve aggregate store statistics |
| `GET` | `/api/orders/admin/:id` | Admin | Retrieve order details |
| `PATCH` | `/api/orders/admin/:id/status` | Admin | Change status to pending, shipped, delivered, or cancelled |

### Users and Analytics

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `GET` | `/api/users` | Admin | List registered users |
| `GET` | `/api/analytics/sales-trends` | Admin | Retrieve seven-day sales trends |
| `GET` | `/api/analytics/top-products` | Admin | Retrieve top-selling products |
| `GET` | `/api/analytics/product-performance` | Admin | Retrieve product sales and stock metrics |
| `GET` | `/api/analytics/revenue-by-category` | Admin | Retrieve category revenue |
| `GET` | `/api/analytics/low-stock` | Admin | Retrieve low-stock products |
| `GET` | `/api/analytics/recent-orders` | Admin | Retrieve recent orders |

### Payments

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| `POST` | `/api/payment/create-intent` | Authenticated | Create a Stripe payment intent |
| `POST` | `/api/payment/confirm` | Authenticated | Verify a Stripe payment and create an order |
| `GET` | `/api/payment/status/:paymentIntentId` | Authenticated | Retrieve Stripe payment status |
| `POST` | `/api/payment/rwandan` | Authenticated | Create a pending Rwandan-payment order |
| `POST` | `/api/payment/webhook` | Public/Stripe | Stripe webhook handler |

No Swagger UI or OpenAPI specification is currently implemented.

## Available Scripts

### Frontend

Run these commands from `frontend/`.

| Command | Purpose |
|---|---|
| `npm run dev` | Start the Vite development server |
| `npm run build` | Build the production frontend |
| `npm run lint` | Run ESLint across the frontend |
| `npm run preview` | Preview the production build locally |

### Backend

Run these commands from `backend/`.

| Command | Purpose |
|---|---|
| `npm start` | Start `src/index.js` with Node.js |
| `npm run dev` | Start and watch `src/index.js` with Nodemon |

The repository does not define an npm script for database setup or migrations.

### Utility Commands

Run these from `backend/` as Node.js scripts:

| Command | Purpose |
|---|---|
| `node setup_db.js` | Create the database and apply `sql/schema.sql` |
| `node migrate.js` | Add payment fields and indexes |
| `node migrate_add_variations.js` | Add product colors, sizes, and specifications |
| `node create_admin.js` | Create the default local administrator |
| `node create_sample_data.js` | Insert demonstration orders and analytics data |

## Testing

No automated test framework or test files are currently configured in the repository. No unit, integration, or end-to-end npm scripts are available.

Recommended baseline checks before submitting changes:

```bash
cd frontend
npm run lint
npm run build
```

For API changes, test the relevant routes with MySQL running and a valid JWT. Stripe and Rwandan payment flows should be tested in isolated accounts or test credentials.

## Building for Production

Build the frontend from `frontend/`:

```bash
npm run build
```

Vite writes the production output to `frontend/dist/`. This directory can be hosted by a static hosting provider or a reverse proxy.

Start the API with:

```bash
cd backend
npm start
```

The backend serves `/uploads` from `backend/uploads/`, but does not contain a single-command frontend-and-backend production deployment configuration.

## Deployment Checklist

- [ ] Set a strong production `JWT_SECRET`.
- [ ] Configure MySQL and back up the database before migrations.
- [ ] Set `NODE_ENV=production`.
- [ ] Set `FRONTEND_ORIGIN` to the deployed frontend origin.
- [ ] Set `VITE_API_URL` to the deployed API origin at build time.
- [ ] Configure Stripe live keys and `STRIPE_WEBHOOK_SECRET` if card payments are enabled.
- [ ] Configure SMTP credentials for production email.
- [ ] Install and configure the optional `twilio` package and Twilio variables if SMS is required.
- [ ] Replace or remove the default administrator account.
- [ ] Use HTTPS for the frontend, API, and Stripe callbacks.
- [ ] Configure persistent storage for `backend/uploads/` or migrate uploads to object storage.
- [ ] Configure process supervision and restart behavior for the backend.
- [ ] Add application logging and production monitoring.
- [ ] Verify CORS, authentication, stock updates, order creation, and payment flows after deployment.

## Contributing

1. Create a focused feature branch.
2. Keep frontend and backend changes scoped to the branch.
3. Update this README when routes, environment variables, scripts, or setup behavior change.
4. Run `npm run lint` and `npm run build` for frontend changes.
5. Start MySQL and exercise relevant API paths for backend changes.
6. Do not commit `.env` files, credentials, uploaded customer data, or generated `dist/` directories.
7. Open a pull request with a clear summary, test evidence, and any migration instructions.

## License

No repository-wide `LICENSE` file has been provided, so a license is not declared for the project as a whole. The backend `package.json` declares MIT metadata for `shopeasy-backend`.
