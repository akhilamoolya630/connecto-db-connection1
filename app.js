require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const path = require('path');

const app = express();

// ── Connect to MongoDB Atlas ──
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅  MongoDB Atlas connected'))
  .catch(err => { console.error('❌  MongoDB connection error:', err); process.exit(1); });

// ── View Engine ──
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// ── Middleware ──
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ── Session ──
app.use(session({
  secret: process.env.SESSION_SECRET || 'conneto_secret_key',
  resave: false,
  saveUninitialized: false,
  store: MongoStore.create({ mongoUrl: process.env.MONGO_URI }),
  cookie: { maxAge: 1000 * 60 * 60 * 24 * 7 } // 7 days
}));

// ── Global locals for all views ──
app.use((req, res, next) => {
  res.locals.user = req.session.user || null;
  next();
});

// ── Routes ──
app.use('/', require('./routes/pages'));
app.use('/auth', require('./routes/auth'));
app.use('/dashboard', require('./routes/dashboard'));

// ── 404 handler ──
app.use((req, res) => {
  res.status(404).render('404', { title: '404 — Conneto' });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀  Conneto running at http://localhost:${PORT}`));
