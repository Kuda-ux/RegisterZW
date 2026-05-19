# RegisterZW — Zimbabwe Company Registration Platform

A modern, one-page web application for company registration services in Zimbabwe. Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, **Prisma ORM**, and **PostgreSQL (Neon)**.

---

## Features

- **Hero Section** — Clear CTA with service highlights
- **How It Works** — Step-by-step registration guide
- **Document Guide** — Old vs new document name reference (CR5, CR6, etc.)
- **Services** — Full list of registration and compliance services
- **Upload Documents** — Secure form to submit client details and documents
- **Registration Status Checker** — Track progress by reference number, email, or phone
- **Quotation Generator** — Interactive price calculator with PDF download & WhatsApp sharing
- **Requirements** — Detailed checklist for Pvt Ltd and PBC registrations
- **FAQ** — Expandable frequently asked questions
- **Contact** — Enquiry form with direct contact details
- **Admin Dashboard** — Password-protected panel to manage clients and update statuses

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Icons | Lucide React |
| ORM | Prisma |
| Database | PostgreSQL via **Neon** (free tier) |
| Email | Nodemailer (Gmail SMTP) |
| Deployment | **Vercel** |

---

## Database — Neon (Recommended Free Option)

**[Neon](https://neon.tech)** is the best free PostgreSQL database for Vercel deployments:

- ✅ **Always-free tier** — 512 MB storage, 1 GB RAM
- ✅ Serverless (instant cold starts, perfect for Vercel)
- ✅ Native Prisma + Next.js support
- ✅ Automatic branching (test vs production)
- ✅ No credit card required

### Setup Neon (5 minutes)

1. Go to [neon.tech](https://neon.tech) → Sign up free
2. Create a new project → name it `registerzw`
3. Copy the **Connection String** — it looks like:
   ```
   postgresql://user:password@ep-xxx.us-east-1.aws.neon.tech/neondb?sslmode=require
   ```
4. Paste it as `DATABASE_URL` in your `.env.local` (local) and in Vercel environment variables (production)

---

## Local Development

### 1. Clone the repository

```bash
git clone https://github.com/Kuda-ux/RegisterZW.git
cd RegisterZW
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the project root:

```env
# Database (Neon PostgreSQL)
DATABASE_URL="postgresql://user:password@ep-xxx.neon.tech/neondb?sslmode=require"

# Email (Gmail SMTP — use an App Password)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
EMAIL_FROM="RegisterZW <noreply@registerzw.co.zw>"

# Admin
ADMIN_PASSWORD=YourSecurePassword123

# WhatsApp & Company Contact
WHATSAPP_NUMBER=+263771234567
NEXT_PUBLIC_WHATSAPP_NUMBER=+263771234567
COMPANY_PHONE=+263771234567
COMPANY_EMAIL=info@registerzw.co.zw
COMPANY_ADDRESS="123 Samora Machel Avenue, Harare, Zimbabwe"

# Base URL
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

### 4. Run database migration

```bash
npx prisma migrate deploy
```

### 5. Seed the database (service prices)

```bash
npm run db:seed
```

### 6. Start the development server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

Admin dashboard: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Deployment on Vercel

### 1. Import to Vercel

1. Go to [vercel.com](https://vercel.com) → New Project
2. Import from GitHub → select `RegisterZW`
3. Framework: **Next.js** (auto-detected)

### 2. Set Environment Variables in Vercel

In your Vercel project → **Settings → Environment Variables**, add all variables from the `.env.local` section above, with your **Neon production DATABASE_URL**.

### 3. Deploy

Vercel will automatically:
- Run `npm run build` (which includes `prisma generate`)
- Deploy the application

### 4. Run migrations on first deploy

After the first deploy, run in your local terminal (pointed at production DB):

```bash
DATABASE_URL="your-neon-url" npx prisma migrate deploy
DATABASE_URL="your-neon-url" npm run db:seed
```

---

## Environment Variables Reference

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | Neon PostgreSQL connection string |
| `EMAIL_HOST` | ✅ | SMTP host (e.g. smtp.gmail.com) |
| `EMAIL_PORT` | ✅ | SMTP port (587) |
| `EMAIL_USER` | ✅ | SMTP username |
| `EMAIL_PASS` | ✅ | SMTP password / App password |
| `EMAIL_FROM` | ✅ | Sender display name + email |
| `ADMIN_PASSWORD` | ✅ | Admin dashboard password |
| `WHATSAPP_NUMBER` | ✅ | WhatsApp number with country code |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | ✅ | Public WhatsApp number |
| `COMPANY_PHONE` | ✅ | Company phone number |
| `COMPANY_EMAIL` | ✅ | Company email address |
| `COMPANY_ADDRESS` | ✅ | Company physical address |
| `NEXT_PUBLIC_BASE_URL` | ✅ | Base URL (https://yoursite.vercel.app) |

---

## Admin Dashboard

Access at `/admin` — protected by `ADMIN_PASSWORD`.

Features:
- View all submitted client registrations
- Search and filter clients
- Update registration status (triggers email notification to client)
- Download/view submitted documents
- WhatsApp client directly

---

## Project Structure

```
RegisterZW/
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Initial service prices
├── src/
│   ├── app/
│   │   ├── admin/          # Admin dashboard
│   │   ├── api/            # API routes (upload, status, quotation, contact, clients, prices)
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── sections/       # All page sections
│   │   ├── Navbar.tsx
│   │   └── Footer.tsx
│   └── lib/
│       ├── db.ts           # Prisma client
│       ├── email.ts        # Nodemailer utilities
│       └── utils.ts        # Helper functions
├── .env.local              # Local environment variables (git-ignored)
├── next.config.js
├── tailwind.config.ts
└── package.json
```

---

## Gmail App Password Setup

For email to work, you need a Gmail **App Password** (not your regular password):

1. Go to [myaccount.google.com/security](https://myaccount.google.com/security)
2. Enable **2-Step Verification**
3. Go to **App Passwords** → Generate for "Mail"
4. Use the 16-character code as `EMAIL_PASS`

---

## License

MIT © RegisterZW 2024
