# Verkeers Support B.V. — Website

Corporate website for **Verkeers Support B.V.**, a Dutch traffic management company offering certified traffic controllers for infrastructure projects, construction sites, events, and emergency response across the Netherlands.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + TypeScript |
| Build tool | Vite 7 |
| Styling | Tailwind CSS 3 |
| Routing | React Router DOM 7 |
| Backend | Express 5 (Node.js) |
| Email | Nodemailer over Hostinger SMTP |
| File upload | Multer (PDF, max 5 MB) |
| Contact form | Web3Forms API |
| CAPTCHA | Cloudflare Turnstile |
| Security | Helmet.js, express-rate-limit |
| Testing | Vitest (unit + integration), Playwright (e2e) |

---

## Pages

| Route | Description |
|---|---|
| `/` | Home — hero, services, about, contact form |
| `/opleiding` | Traffic controller training course |
| `/vacatures` | Job application with CV upload |
| `/privacybeleid` | Privacy policy |

---

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm

### Installation

```bash
npm install
```

### Environment variables

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

| Variable | Description |
|---|---|
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms access key for the contact form |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (client-side) |
| `TURNSTILE_SECRET_KEY` | Cloudflare Turnstile secret key (server-side) |
| `SMTP_HOST` | SMTP hostname (e.g. `smtp.hostinger.com`) |
| `SMTP_PORT` | SMTP port (e.g. `465`) |
| `SMTP_USER` | SMTP login email |
| `SMTP_PASS` | SMTP password |
| `JOB_APPLICATION_TO_EMAIL` | Recipient address for job applications |
| `JOB_APPLICATION_FROM_EMAIL` | Sender address for job application emails |
| `JOB_APPLICATION_FROM_NAME` | Sender display name |
| `PORT` | Express server port (default: `3001`) |

---

## Development

Run the Vite dev server and Express backend together:

```bash
npm run dev:full
```

Or separately:

```bash
# Frontend only
npm run dev

# Backend only
npm run dev:server
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to the Express server on port `3001`.

---

## Production Build

```bash
npm run build
```

Output is written to `dist/`. Serve it with the Express server:

```bash
npm start
```

The server applies gzip compression, security headers (Helmet.js), and rate limiting on API routes.

---

## Testing

```bash
# Unit tests
npm run test:unit

# Integration tests
npm run test:integration

# End-to-end tests (Playwright)
npm run test:e2e

# All tests
npm run test
```

---

## Project Structure

```
src/
  components/       # UI components (Header, Hero, Services, Features, etc.)
  pages/            # Route-level page components
  assets/           # Images (hero, team, work photos)
server/             # Express backend
  job-application.js  # CV upload + email handler
tests/
  server/           # Unit and integration tests
  e2e/              # Playwright end-to-end tests
public/             # Static assets (favicon, OG image, sitemap, robots.txt)
```

---

## License

Private — all rights reserved. © Verkeers Support B.V.
