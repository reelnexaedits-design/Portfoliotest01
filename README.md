# Alex Rivera — Portfolio SaaS

A production-ready portfolio SaaS with dark luxury design, cinematic animations, Firebase auth, Firestore, Stripe payments, and a full admin dashboard.

---

## ✨ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom CSS Design System
- **Animations**: Framer Motion + GSAP + Lenis Smooth Scroll
- **Auth**: Firebase Authentication (Email + Google)
- **Database**: Firestore
- **Storage**: Firebase Storage
- **Payments**: Stripe (subscriptions, webhooks)
- **Deployment**: Vercel

---

## 🚀 Getting Started

### 1. Clone & Install

```bash
git clone <your-repo-url>
cd portfolio-saas
npm install
```

### 2. Configure Environment Variables

Copy `.env.local.example` to `.env.local`:

```bash
cp .env.local.example .env.local
```

Fill in all values (Firebase, Stripe, Site URL).

### 3. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project
3. Enable **Authentication** → Email/Password + Google
4. Create a **Firestore Database** (start in production mode)
5. Enable **Firebase Storage**
6. Copy your config to `.env.local`
7. Generate a service account key for Admin SDK:
   - Project Settings → Service accounts → Generate new private key
   - Copy values to `FIREBASE_ADMIN_*` env vars

**Deploy Firestore rules:**
```bash
firebase deploy --only firestore:rules
firebase deploy --only storage
```

### 4. Stripe Setup

1. Create a [Stripe account](https://stripe.com)
2. Create your products/prices in the Stripe Dashboard
3. Copy Price IDs to `src/lib/data.ts` in the `PRICING_PLANS` array:
   ```ts
   stripePriceIdMonthly: "price_xxx",
   stripePriceIdYearly:  "price_yyy",
   ```
4. Set up webhook endpoint:
   - URL: `https://yourdomain.com/api/stripe/webhook`
   - Events: `checkout.session.completed`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_succeeded`, `invoice.payment_failed`
5. Copy webhook secret to `STRIPE_WEBHOOK_SECRET`

**Local webhook testing:**
```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

### 5. Make Yourself Admin

After signing up, go to Firestore → `users` collection → find your document → change `role` from `"user"` to `"admin"`.

### 6. Run Development Server

```bash
npm run dev
# Open http://localhost:3000
```

---

## 📁 Project Structure

```
src/
├── app/
│   ├── page.tsx                 # Home page
│   ├── about/                   # About page
│   ├── portfolio/               # Portfolio + [slug] detail
│   ├── services/                # Services page
│   ├── pricing/                 # Pricing page
│   ├── contact/                 # Contact form
│   ├── login/                   # Auth pages
│   ├── signup/
│   ├── forgot-password/
│   ├── dashboard/               # User dashboard (protected)
│   │   ├── profile/
│   │   ├── subscription/
│   │   ├── invoices/
│   │   ├── favorites/
│   │   └── support/
│   ├── admin/                   # Admin panel (admin only)
│   │   ├── projects/
│   │   ├── testimonials/
│   │   ├── pricing-plans/
│   │   ├── leads/
│   │   └── users/
│   └── api/
│       └── stripe/
│           ├── checkout/        # Create checkout session
│           ├── portal/          # Customer portal redirect
│           └── webhook/         # Stripe event handler
├── components/
│   ├── layout/                  # Navbar, Footer, Providers
│   ├── sections/                # Page sections
│   └── ui/                      # Reusable UI components
├── lib/
│   ├── firebase.ts              # Firebase client
│   ├── data.ts                  # Static content/data
│   └── utils.ts                 # Utilities + animation variants
└── types/
    └── index.ts                 # TypeScript types
```

---

## 🎨 Design System

| Token | Value |
|---|---|
| Background | `#080808` |
| Card | `#111111` |
| Orange | `#f97316` |
| Font Display | Clash Display |
| Font Body | Satoshi |

---

## 🚢 Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Add env vars in Vercel Dashboard → Settings → Environment Variables
```

**Required env vars on Vercel:**
- All `NEXT_PUBLIC_FIREBASE_*`
- All `FIREBASE_ADMIN_*`
- `STRIPE_SECRET_KEY`, `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_WEBHOOK_SECRET`
- `NEXT_PUBLIC_SITE_URL` (your production URL)

---

## 🔐 Firestore Collections

| Collection | Description |
|---|---|
| `users` | User profiles + subscription data |
| `projects` | Portfolio projects |
| `testimonials` | Client testimonials |
| `pricingPlans` | Subscription plans |
| `contactLeads` | Contact form submissions |
| `supportTickets` | Dashboard support requests |
| `invoices` | Stripe invoice records |

---

## 📄 License

MIT — free to use and customize for personal and commercial projects.
