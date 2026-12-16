# Phantom Loyalty

Phantom Loyalty is a full-stack loyalty and rewards platform for Sri Lankan businesses. It connects:

- **Business owners** who create loyalty programs, set point rules, manage rewards, cashiers, customers, and messages.
- **Cashiers** who record purchases and approve or reject reward redemptions.
- **Customers** who join memberships, earn points, claim rewards, and view purchase and redemption history.

The project was built as a NoSQL data-modelling final project and uses MongoDB/Mongoose for persistence.

## Team and contributions

The project history is primarily attributed to **medev7337**; the repository also contains a commit by the `SM` Git author account.

| Area                      | Contribution                                                                                                         |
| ------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Full-stack implementation | Authentication, role-based dashboards, business and cashier workflows, loyalty calculations, and MongoDB integration |
| Frontend                  | React interface, role-specific navigation, responsive layouts, themes, charts, notifications, and Vite proxy setup   |
| Backend                   | Express REST API, Passport JWT authentication, Mongoose models, SMS integration, and Polar subscription webhooks     |
| Testing and documentation | Build/syntax checks, development log, bug tracking, and setup documentation                                          |

## Technology stack

### Frontend

- React 19
- React Router
- Vite
- Axios and native `fetch`
- Tailwind CSS
- Recharts
- Lucide React
- GSAP and Lenis
- React Three Fiber / Drei

### Backend

- Node.js
- Express 5
- MongoDB
- Mongoose
- Passport Local and Passport JWT
- JSON Web Tokens
- bcryptjs
- Joi
- Polar SDK
- SMSAPI.lk REST API

## Features

- Email/password signup and login with an HTTP-only JWT cookie
- Three dashboard roles: business owner, cashier, and customer
- Business creation, renaming, point-per-100-LKR rules, and plan limits
- Cashier assignment and removal
- Customer membership registration and opt-out
- Purchases with automatic point calculation
- Rewards, reward redemption references, and accept/reject workflows
- Automatic point restoration when a redemption is rejected
- Analytics and charts for spending, points, redemptions, and top customers/rewards
- In-app notifications and SMS message history
- Polar premium subscriptions, checkout, cancellation, payment history, and signed webhooks

## Architecture

```text
Browser / React SPA
        |
        | /api requests
        v
Vite development proxy
        |
        v
Express REST API
  |-- Passport JWT authentication
  |-- Auth routes
  |-- User, business, cashier, and loyalty routes
  |-- Polar checkout/payment routes
  |-- Polar webhook handler
  |-- SMSAPI.lk service
        |
        v
MongoDB via Mongoose
```

The frontend is a browser router SPA. The backend is the source of truth for authorization and loyalty calculations. Protected API requests use a JWT stored in an HTTP-only cookie.

The Vite development server proxies `/api` requests to `http://localhost:3773`, so the backend should use port `3773` during local development.

## Database design

MongoDB collections are represented by Mongoose models.

| Model        | Purpose                                                             | Main relationships                                                       |
| ------------ | ------------------------------------------------------------------- | ------------------------------------------------------------------------ |
| `User`       | Account, profile, phone, plan, and Polar subscription fields        | Referenced by memberships, purchases, cashiers, redeems, and SMS records |
| `Business`   | Business name, owner, and points-per-100 rule (`pph`)               | Belongs to a `User` owner                                                |
| `Membership` | Customer membership and earned/current/redeemed points              | Links a `User` customer to a `Business`                                  |
| `Cashier`    | Employment assignment                                               | Links a `User` to a `Business`                                           |
| `Purchase`   | Transaction amount, awarded points, cashier, customer, and employer | References cashier, customer, and business                               |
| `Reward`     | Reward name and point price                                         | Belongs to a `Business`                                                  |
| `Redeem`     | Reward claim reference and pending/completed/rejected status        | References a customer and business                                       |
| `SMS`        | Saved message content and message type                              | References a customer and business                                       |

### Point calculation

```text
points awarded = purchase amount / 100 * business.pph
```

The default `pph` is `100`. Claiming a reward subtracts its price from the membership balance and records a redemption. Rejecting that redemption restores the reward price to the membership balance.

### Plan limits

- Free accounts: at most 3 businesses.
- Free businesses: at most 100 customers.
- Polar-paid accounts: no paid-plan limits are currently enforced in the business/customer limit checks.

## Project structure

```text
backend/
  src/
    app.js
    config/       # MongoDB, Passport, and Polar
    controllers/  # HTTP handlers and webhook processing
    middleware/   # JWT authentication
    models/       # Mongoose schemas
    routes/       # Express routes
    services/     # SMSAPI.lk integration
    utils/        # Reference generator

frontend/
  src/
    components/   # Shared navigation and route guards
    context/      # Authentication, API, and notification providers
    pages/        # Landing, business, cashier, and customer dashboards
    themes/       # Dashboard themes
```

## Installation

### Prerequisites

- Node.js 20 or later
- npm
- MongoDB or MongoDB Atlas
- A Polar account for subscription payments
- An SMSAPI.lk account for live SMS delivery

### 1. Clone and install dependencies

```bash
git clone <repository-url>
cd phantom-loyality

cd backend
npm install

cd ../frontend
npm install
```

### 2. Configure the backend

Copy the example environment file:

```bash
cd backend
cp .env.example .env
```

Set the values in `backend/.env`:

```dotenv
PORT=3773
MONGO_URI=mongodb://127.0.0.1:27017/phantom_loyalty
JWT_SECRET=a-long-random-secret
NODE_ENV=development

POLAR_ACCESS_TOKEN=polar_sandbox_access_token
POLAR_PRODUCT_ID=polar_product_id
FRONTEND_URL=http://localhost:5173
POLAR_WEBHOOK_SECRET=polar_webhook_secret

SMS_API_TOKEN=smsapi_bearer_token
SMS_SENDER_ID=approved_sender_id
```

`NODE_ENV=production` enables the secure cookie flag.

### 3. Run MongoDB

Use a local MongoDB instance or a MongoDB Atlas connection string. The backend exits if it cannot connect.

### 4. Start the backend

```bash
cd backend
node --env-file=.env src/app.js
```

The API is available at `http://localhost:3773`; the health endpoint is `/api/health`.

### 5. Start the frontend

In another terminal:

```bash
cd frontend
npm run dev
```

Open `http://localhost:5173`.

To produce a frontend build:

```bash
cd frontend
npm run build
npm run preview
```

## API endpoints

All `/api/user` and `/api/payments` endpoints require authentication except where noted. Authentication uses the HTTP-only `token` cookie.

### Health

| Method | Endpoint      | Description      |
| ------ | ------------- | ---------------- |
| `GET`  | `/api/health` | API health check |

### Authentication

| Method | Endpoint           | Description                               |
| ------ | ------------------ | ----------------------------------------- |
| `GET`  | `/api/auth/me`     | Get the authenticated user                |
| `POST` | `/api/auth/signup` | Create an account and set the auth cookie |
| `POST` | `/api/auth/login`  | Login and set the auth cookie             |
| `POST` | `/api/auth/logout` | Clear the auth cookie                     |

### User data and businesses

| Method  | Endpoint                    | Description                                                            |
| ------- | --------------------------- | ---------------------------------------------------------------------- |
| `GET`   | `/api/user/data`            | Get dashboards, memberships, purchases, redeems, rewards, and messages |
| `POST`  | `/api/user/business/create` | Create a business                                                      |
| `PATCH` | `/api/user/business/rename` | Rename a business                                                      |
| `PATCH` | `/api/user/business/pph`    | Update a business point rule                                           |

### Cashiers and purchases

| Method  | Endpoint                                 | Description                        |
| ------- | ---------------------------------------- | ---------------------------------- |
| `POST`  | `/api/user/business/newCashier`          | Assign a user as cashier           |
| `POST`  | `/api/user/business/fireCashier`         | Remove a cashier                   |
| `POST`  | `/api/user/cashier/new`                  | Record a purchase and award points |
| `PATCH` | `/api/user/cashier/acceptOrRejectRedeem` | Accept or reject a redemption      |

### Customers, rewards, and messaging

| Method  | Endpoint                          | Description                            |
| ------- | --------------------------------- | -------------------------------------- |
| `POST`  | `/api/user/business/optOut`       | Remove a customer membership           |
| `POST`  | `/api/user/business/customSms`    | Send and save a custom SMS             |
| `POST`  | `/api/user/business/createReward` | Create a reward                        |
| `PATCH` | `/api/user/business/editReward`   | Edit a reward                          |
| `POST`  | `/api/user/business/deleteReward` | Delete a reward                        |
| `POST`  | `/api/user/customer/claimReward`  | Claim a reward and create a redemption |

### Polar payments

| Method | Endpoint                 | Description                                  |
| ------ | ------------------------ | -------------------------------------------- |
| `GET`  | `/api/payments/status`   | Read the current plan and subscription state |
| `GET`  | `/api/payments/history`  | Get Polar order history                      |
| `POST` | `/api/payments/checkout` | Create a Polar checkout session              |
| `POST` | `/api/payments/cancel`   | Cancel at the end of the billing period      |
| `POST` | `/api/payments/webhook`  | Polar signed webhook receiver                |

## Polar setup

1. Create a Polar sandbox product and copy its product ID.
2. Create a Polar access token for the sandbox environment.
3. Set `POLAR_ACCESS_TOKEN`, `POLAR_PRODUCT_ID`, and `FRONTEND_URL`.
4. Create a Polar webhook endpoint pointing to `/api/payments/webhook` on your public HTTPS URL.
5. Copy the Polar webhook signing secret into `POLAR_WEBHOOK_SECRET`.
6. Subscribe to subscription lifecycle events. The handler supports created, active, updated, canceled, uncanceled, and revoked events.

The webhook is mounted with the raw request body before JSON parsing so Polar signatures can be verified.

For local webhook testing, expose port `3773` through a secure tunnel and register that public `/api/payments/webhook` URL in Polar.

## SMS and messaging setup

The SMS service uses the SMSAPI.lk v2 endpoint:

```text
https://v2.smsapi.lk/api/v1/sms/single
```

Set `SMS_API_TOKEN` to the Bearer token and `SMS_SENDER_ID` to an approved sender ID. Sri Lankan numbers are normalized to `94XXXXXXXXX`. Temporary HTTP `429` and `503` responses are retried with the same idempotency key.

SMS is sent for:

- Membership registration
- Cashier assignment
- Purchases
- Reward claims
- Customer opt-out
- Custom business messages

Message attempts are saved as `SMS` records after successful delivery.

## Test evidence

No backend or frontend unit-test suite is configured. The backend `npm test` script is still the default placeholder.

Validation performed for this README:

| Check                                         | Result                                    |
| --------------------------------------------- | ----------------------------------------- | --------------------------------------- |
| `cd frontend && npm run build`                | Passed; Vite produced a production bundle |
| `cd backend && find src -name '\*.js' -print0 | xargs -0 -n1 node --check`                | Passed for all backend JavaScript files |
| `cd frontend && npm run lint`                 | Not fully green: 1 error and 4 warnings   |

The lint error is in [BusinessBilling.jsx](/home/sm/Projects/phantom-loyality/frontend/src/pages/business/BusinessBilling.jsx): React Hooks immutability rules reject assigning `window.location.href`. The warnings are unused variables in [Home.jsx](/home/sm/Projects/phantom-loyality/frontend/src/pages/Home.jsx) and [BusinessOverview.jsx](/home/sm/Projects/phantom-loyality/frontend/src/pages/business/BusinessOverview.jsx).

## Screenshots

No screenshots or demo images are currently committed to the repository. Recommended deliverables are:

- Landing page
- Signup/login
- Business overview
- Customer, reward, redemption, and purchase views
- Cashier dashboard
- Customer dashboard
- Billing/Polar checkout
- SMS message history

## Known limitations

- No automated test suite or test coverage report is included.
- Free-plan limits are basic business/count checks; some premium features are not yet fully differentiated.
- The backend has no dedicated `start` or `dev` npm script.
- CORS is currently open for development.
- Some API handlers use broad validation and should add stricter ownership, amount, and plan checks.
- Several workflow updates are not protected against duplicate or race-condition operations.
- Reward redemption claim logic does not currently prevent a negative balance.
- SMS delivery and payment history depend on live external service configuration and account balance.
- Polar SDK field names and checkout behavior should be rechecked against the installed SDK version during deployment.
- No screenshots are included yet.
- Frontend lint is not currently green and the production build reports a large JavaScript chunk warning.
