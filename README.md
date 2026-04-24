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

## Deployment (Hostinger)

The site is deployed automatically via GitHub Actions on every push to `main`.

### How it works

1. GitHub Actions runs typecheck + unit tests + Vite build
2. Built files are rsynced to Hostinger over SSH (`dist/`, `server/`, `server.js`, `package.json`, `package-lock.json`)
3. `npm ci --omit=dev` installs production dependencies on the server
4. `touch tmp/restart.txt` signals Passenger to restart the Node.js process

### Hostinger hPanel setup

1. Go to **hPanel → Node.js** and create a Node.js application
2. Set the **entry point** to `server.js`
3. Set the **Node.js version** to 20
4. Note the application path (e.g. `/home/username/domains/verkeersupport.nl/public_html`)

### GitHub secrets required

Add these secrets under **Settings → Secrets and variables → Actions**:

| Secret | Description |
|---|---|
| `HOSTINGER_HOST` | Server hostname (e.g. `srv123.hostinger.com`) |
| `HOSTINGER_USER` | SSH username |
| `HOSTINGER_SSH_KEY` | Private SSH key (generate with `ssh-keygen -t ed25519`) |
| `HOSTINGER_PATH` | Absolute path to app directory on server |
| `VITE_WEB3FORMS_ACCESS_KEY` | Web3Forms access key (injected at build time) |
| `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key (injected at build time) |

### Adding the SSH key to Hostinger

```bash
# Generate a key pair locally
ssh-keygen -t ed25519 -C "github-actions-deploy" -f deploy_key

# Copy the public key to Hostinger
ssh-copy-id -i deploy_key.pub user@your-hostinger-host

# Add the private key (deploy_key) as HOSTINGER_SSH_KEY secret in GitHub
```

Server-side `.env` with `TURNSTILE_SECRET_KEY`, `SMTP_*`, and `JOB_APPLICATION_*` variables must be set manually in hPanel or via SSH — they are never stored in the repository.

---

## License

Private — all rights reserved. © Verkeers Support B.V.
