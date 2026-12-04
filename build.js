#!/usr/bin/env node
/*
 * Pre-renders every page, in English and Hindi, from content/*.json so the live site
 * loads complete HTML instantly (no flash) and Google can index everything.
 * Netlify runs this automatically on every deploy (see netlify.toml).
 * Run locally with:  node scripts/build.js      (no npm install needed)
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const RP = require(path.join(ROOT, 'js', 'app.js'));

function readJSON(file) {
  try { return JSON.parse(fs.readFileSync(path.join(ROOT, 'content', file), 'utf8')); }
  catch (e) { console.warn('! could not read content/' + file + ' (' + e.message + ') — using empty data'); return {}; }
}
const RAW = {};
for (const [key, file] of Object.entries(RP.CONTENT_FILES)) RAW[key] = readJSON(file);

function fill(html, name, value) {
  const re = new RegExp('<!--rp:' + name + '-->[\\s\\S]*?<!--/rp:' + name + '-->');
  if (!re.test(html)) throw new Error('marker rp:' + name + ' missing');
  return html.replace(re, () => '<!--rp:' + name + '-->' + value + '<!--/rp:' + name + '-->');
}
function setAttr(html, name, value) {
  const re = new RegExp('(<html[^>]*?)\\s' + name + '="[^"]*"');
  return re.test(html) ? html.replace(re, (m, a) => a + ' ' + name + '="' + value + '"') : html.replace('<html', '<html ' + name + '="' + value + '"');
}
const waDigits = String((RAW.integrations || {}).whatsapp_number || '').replace(/\D/g, '');
const wa = waDigits.length >= 10 && waDigits.length <= 15 ? waDigits : '';

function renderInto(template, page, extra, rendered) {
  const R = RP.renderPage(page, RAW, extra, rendered);
  let html = template;
  html = fill(html, 'head', '\n' + R.head + '\n');
  html = fill(html, 'body', R.body);
  html = fill(html, 'global', R.global);
  html = setAttr(html, 'data-page', page);
  html = setAttr(html, 'data-rendered', rendered ? 'true' : 'false');
  html = setAttr(html, 'data-wa', wa);
  return html;
}

let count = 0;
const urls = [];
for (const [page, meta] of Object.entries(RP.PAGE_META)) {
  const file = path.join(ROOT, meta.file);
  fs.writeFileSync(file, renderInto(fs.readFileSync(file, 'utf8'), page, null, true));
  urls.push('/' + meta.file);
  count++;
}

// page.html: header/footer pre-rendered; the body is filled in the browser from ?slug=
const pageTpl = fs.readFileSync(path.join(ROOT, 'page.html'), 'utf8');
fs.writeFileSync(path.join(ROOT, 'page.html'), renderInto(pageTpl, 'page', { slug: '' }, false));

// Every custom page from /admin gets its own pre-rendered file: /p/<slug>.html
const pDir = path.join(ROOT, 'p');
fs.rmSync(pDir, { recursive: true, force: true });
fs.mkdirSync(pDir, { recursive: true });
const pages = ((RAW.pages || {}).en || RAW.pages || {}).pages || [];
for (const p of pages) {
  const slug = RP.slugify(p.slug || p.title);
  if (!slug) continue;
  fs.writeFileSync(path.join(pDir, slug + '.html'), renderInto(pageTpl, 'page', { slug }, true));
  urls.push('/p/' + slug + '.html');
  count++;
}

// sitemap.xml + robots.txt
const site = String((RAW.integrations || {}).site_url || '').replace(/\/+$/, '');
if (/^https?:\/\//.test(site)) {
  const today = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map(u => '  <url><loc>' + site + u + '</loc><lastmod>' + today + '</lastmod></url>').join('\n') + '\n</urlset>\n');
  fs.writeFileSync(path.join(ROOT, 'robots.txt'), 'User-agent: *\nDisallow: /admin/\nSitemap: ' + site + '/sitemap.xml\n');
}

console.log('✓ Pre-rendered ' + count + ' pages (English + हिंदी) from content/*.json · v2.0');
