/**
 * convert.js — Run ONCE to convert your original HTML files to EJS
 * Usage: node convert.js
 * 
 * Place your original HTML files (index.html, about.html, contact.html)
 * in THIS directory, then run this script.
 */
const fs = require('fs');
const path = require('path');

const conversions = [
  { src: 'index.html',   dst: 'views/index.ejs' },
  { src: 'about.html',   dst: 'views/about.ejs' },
  { src: 'contact.html', dst: 'views/contact.ejs' },
];

const linkReplacements = [
  ['href="index.html"',   'href="/"'],
  ['href="about.html"',   'href="/about"'],
  ['href="contact.html"', 'href="/contact"'],
  ['href="signin.html"',  'href="/signin"'],
  ['href="signup.html"',  'href="/signup"'],
  ["href='index.html'",   "href='/'"],
  ["href='about.html'",   "href='/about'"],
  ["href='contact.html'", "href='/contact'"],
  ["href='signin.html'",  "href='/signin'"],
  ["href='signup.html'",  "href='/signup'"],
  ["location.href='index.html'",   "location.href='/'"],
  ["location.href='about.html'",   "location.href='/about'"],
  ["location.href='contact.html'", "location.href='/contact'"],
  ["location.href='signin.html'",  "location.href='/signin'"],
  ["location.href='signup.html'",  "location.href='/signup'"],
];

conversions.forEach(({ src, dst }) => {
  if (!fs.existsSync(src)) {
    console.log(`⚠️  ${src} not found — skipping`);
    return;
  }

  let content = fs.readFileSync(src, 'utf8');

  // Fix all navigation links
  for (const [from, to] of linkReplacements) {
    content = content.split(from).join(to);
  }

  // Replace <meta charset> + <meta viewport> + <title> block with EJS include
  content = content.replace(
    /<meta charset="UTF-8">\s*\n\s*<meta name="viewport"[^>]+>\s*\n\s*<title>[^<]*<\/title>/,
    `<%- include('partials/head') %>`
  );

  fs.writeFileSync(dst, content);
  console.log(`✅  ${src}  →  ${dst}`);
});

console.log('\n✅  Conversion complete! You can delete convert.js now.\n');
