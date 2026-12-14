# Crown Digital — Agency Website

Static web application built with semantic HTML, Tailwind CSS (CDN), vanilla JavaScript, and SVG brand assets, wired to Google Sheets via Google Apps Script.

## Project Structure

- `index.html` — Main landing page, pricing calculator, portfolio filter, and proposal forms
- `styles.css` — Custom CSS variables, grid patterns, and interactive component states
- `app.js` — Interactive UI logic and Google Sheet webhook submission handler
- `crown-digital-icon.svg` — Favicon and square brand emblem
- `crown-digital-wordmark.svg` — Full horizontal brand wordmark
- `vercel.json` — Clean URLs, security headers, and static asset caching rules
- `google-apps-script.gs` — Backend receiver script for your Google Sheet (deploy in Google Apps Script, not required by Vercel runtime)

## Deploying to Vercel

### 1. Project Settings (Vercel Dashboard)
- **Framework Preset:** `Other`
- **Root Directory:** `./`
- **Build Command:** *(leave empty)*
- **Output Directory:** `.` *(or leave default)*
- **Install Command:** *(leave empty)*

### 2. Connect Google Sheets
1. Open your Google Sheet (`Crown Digital - Client Inquiries`) -> **Extensions** -> **Apps Script**.
2. Paste the contents of `google-apps-script.gs` and click **Deploy** -> **New deployment** -> **Web app**.
3. Set **Execute as:** `Me` and **Who has access:** `Anyone`.
4. Copy the generated `https://script.google.com/macros/s/.../exec` URL and either:
   - Paste it into `DEFAULT_WEBHOOK_URL` in `app.js` before pushing to GitHub, **or**
   - Save it directly on the live site via **Google Sheet Connection Settings**.
