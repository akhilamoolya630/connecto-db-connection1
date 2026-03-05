# Conneto — Express + EJS + MongoDB Atlas

## Setup

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment
Copy `.env.example` to `.env` and fill in your values:
```bash
cp .env.example .env
```

Edit `.env`:
```
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.xxxxx.mongodb.net/conneto?retryWrites=true&w=majority
SESSION_SECRET=any_long_random_string
PORT=3000
```

### 3. Convert your original HTML pages (index, about, contact)
Place `index.html`, `about.html`, `contact.html` in the project root, then run:
```bash
node convert.js
```
This auto-converts the 3 pages to EJS and fixes all navigation links.
Delete `convert.js` after running.

### 4. Start the server
```bash
npm start        # production
npm run dev      # development (auto-reload with nodemon)
```

Visit: http://localhost:3000

---

## How it works

| Route | What it does |
|---|---|
| `GET /` | Home page |
| `GET /signup` | Sign up form |
| `POST /auth/register` | Creates user in MongoDB, redirects by role |
| `GET /signin` | Sign in form |
| `POST /auth/login` | Authenticates user, redirects by role |
| `GET /auth/logout` | Destroys session, redirects to /signin |
| `GET /dashboard` | Student dashboard (requires login + student role) |
| `GET /company-dashboard` | Company dashboard (requires login + company role) |

## Database
- Single `users` collection in MongoDB Atlas
- `role` field: `"student"` or `"company"`
- Passwords hashed with bcryptjs (12 rounds)
- Sessions stored in MongoDB via connect-mongo

## File structure
```
conneto/
├── app.js              ← Express entry point
├── models/User.js      ← Mongoose user model
├── routes/
│   ├── auth.js         ← Register + Login + Logout
│   ├── pages.js        ← Public pages + company dashboard
│   └── dashboard.js    ← Student dashboard (protected)
├── middleware/auth.js  ← Session guards
└── views/
    ├── signup.ejs      ← Sign up with role selection
    ├── signin.ejs      ← Sign in
    ├── dashboard.ejs   ← Student dashboard (name from session)
    ├── company-dashboard.ejs ← Company placeholder
    ├── index.ejs       ← Home (fill via convert.js)
    ├── about.ejs       ← About (fill via convert.js)
    ├── contact.ejs     ← Contact (fill via convert.js)
    └── partials/head.ejs
```
