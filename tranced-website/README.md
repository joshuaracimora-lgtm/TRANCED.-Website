# TRANCED. Productions Website

Premium lighting, sound, and staging for live events. Powered by the TRANCED. AI Lighting Engine.

Built with **Vite + React 19 + TypeScript + Tailwind CSS**. The Gemini API is called through a Vercel serverless function so the API key stays off the client.

---

## Quick Start (Local Development)

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

```bash
cp .env.example .env.local
```

Open `.env.local` and fill in:

- `GEMINI_API_KEY` — Get one at https://aistudio.google.com/app/apikey
- `VITE_FORMSPREE_ID` — Sign up at https://formspree.io, create a form, and grab the ID from the form URL.

### 3. Run the dev server

For the full app (frontend + serverless `/api` routes), use the Vercel CLI:

```bash
npm install -g vercel
vercel dev
```

This proxies `/api/lighting-cues` to the serverless function locally.

Alternatively, for **frontend-only** dev (the AI engine won't work but everything else will):

```bash
npm run dev
```

---

## Deploy to Vercel (Recommended — 5 minutes)

This is the easiest path and the one this project is configured for.

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
gh repo create tranced-website --private --source=. --push
# or: create a repo manually on github.com and `git remote add origin ...`
```

### 2. Import the repo on Vercel

1. Go to https://vercel.com/new
2. Select your GitHub repo
3. Vercel auto-detects Vite — leave the defaults
4. Click **Environment Variables** and add:
   - `GEMINI_API_KEY` = your Gemini key
   - `VITE_FORMSPREE_ID` = your Formspree ID
5. Click **Deploy**

That's it. You'll get a free `.vercel.app` URL immediately. To use a custom domain, go to **Project Settings → Domains**.

### 3. Future deploys

Just push to your `main` branch — Vercel auto-rebuilds and redeploys.

---

## Alternate Hosts

- **Netlify** — Works similarly. The serverless function in `api/lighting-cues.ts` needs to be moved to `netlify/functions/lighting-cues.ts` and the handler signature adjusted.
- **GitHub Pages / Cloudflare Pages (static-only)** — You'd need to either remove the AI feature or host the serverless function on a separate service (e.g. Cloudflare Workers).

---

## Project Structure

```
tranced-website/
├── api/
│   └── lighting-cues.ts      # Vercel serverless function (Gemini proxy)
├── public/
│   └── logo.png              # The spinning spiral logo
├── src/
│   ├── pages/
│   │   ├── Home.tsx
│   │   ├── Rentals.tsx
│   │   ├── Products.tsx      # Contains the AI Lighting Engine demo
│   │   └── Contact.tsx       # Contact form (Formspree)
│   ├── services/
│   │   └── geminiService.ts  # Client wrapper for /api/lighting-cues
│   ├── App.tsx               # Layout, navbar (with spinning logo), footer
│   ├── main.tsx              # Entry point
│   ├── index.css             # Global styles + spinning animation
│   └── types.ts
├── .env.example
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
├── vercel.json
└── vite.config.ts
```

---

## Key Features

### Spinning Logo Animation

The logo (a concentric spiral of "TRANCED.") rotates continuously in the navbar, hero, and footer. Defined in `src/index.css`:

- `.tranced-logo-spin` — full rotation every 18 seconds (navbar)
- `.tranced-logo-spin-slow` — full rotation every 32 seconds (footer & ambient placements)

Respects `prefers-reduced-motion`.

### Secure AI Endpoint

The Gemini call lives in `api/lighting-cues.ts` (a Vercel serverless function). The browser POSTs to `/api/lighting-cues` and the server makes the actual Gemini call — `GEMINI_API_KEY` never reaches the client.

### Mobile Navigation

Tap the hamburger icon (top right on screens < `md`) to open a full-height drawer. Body scroll is locked while open and the menu auto-closes on route changes.

### Working Contact Form

POSTs to Formspree using `fetch`. Shows success/error states. To swap Formspree for Resend, EmailJS, or your own backend, edit `src/pages/Contact.tsx` — only the `handleSubmit` function needs to change.

---

## Build for Production

```bash
npm run build
```

Output goes to `dist/`. Preview the build locally with:

```bash
npm run preview
```

---

## Troubleshooting

**"AI Service unavailable"** in The Lab page — Make sure `GEMINI_API_KEY` is set in Vercel project settings (Environment Variables) and that you've redeployed since adding it.

**Form says "not configured"** — `VITE_FORMSPREE_ID` is missing from your env vars. Note that Vite only reads env vars at build time, so you need to redeploy after adding it.

**Logo doesn't spin** — Check that you don't have `prefers-reduced-motion` enabled in your OS accessibility settings. The animation is intentionally disabled in that case.
