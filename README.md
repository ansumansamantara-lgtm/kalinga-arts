# Kalinga Arts: Multi-Vendor E-Commerce Marketplace (100% Free to Launch)

A production-ready, scalable, and secure multi-vendor e-commerce platform focused on Odisha-based products. Built with a **zero-cost architecture** using free-tier services (Vercel, Neon/Supabase, Resend Email OTP) so you can launch without spending a single rupee.

## 🏗️ Architecture & Tech Stack

- **Frontend/Backend**: Next.js 14 (App Router, Server Components, API Routes)
- **Database**: PostgreSQL (Neon.tech or Supabase free tier)
- **Authentication**: NextAuth.js with **100% Free Email OTP** via Resend (3,000 free emails/month)
- **Styling**: Tailwind CSS + Radix UI primitives (Mobile-first, accessible)
- **Security**: OWASP Top 10 compliant headers, RBAC middleware, encrypted sensitive data
- **Deployment**: Vercel Hobby Tier (Free SSL, global CDN, automated CI/CD)

## 🛡️ Security & Privacy Features

1. **Role-Based Access Control (RBAC)**: Strict middleware separation for Customer, Seller, Admin, and Founder.
2. **Seller Privacy**: Bank details are **not** collected at signup. They are optional, encrypted at rest, masked in the UI, and only accessible by the secure finance subsystem post-approval.
3. **Founder Control Center**: Completely hidden from public routing and protected by strict `FOUNDER` role checks. Includes audit logging for all sensitive actions.
4. **Configurable Economics**: Platform commission and handling fees are stored in the `PlatformSettings` database model, allowing dynamic adjustment without code changes.
5. **Data Protection**: HTTPS enforced, secure HTTP headers (CSP, HSTS, X-Frame-Options), and password hashing (bcrypt) for administrative accounts.

## 📁 Project Structure

```text
├── prisma/
│   └── schema.prisma          # Database schema with RBAC, privacy, and audit models
├── src/
│   ├── app/
│   │   ├── (customer)/        # Customer-facing routes (cart, checkout, products)
│   │   ├── (seller)/          # Seller dashboard (privacy-first, masked financials)
│   │   ├── (founder)/         # Hidden super-admin control center
│   │   ├── api/               # Backend API routes (auth, webhooks, payments)
│   │   ├── layout.tsx         # Root layout with security metadata
│   │   └── page.tsx           # Odisha-first branded landing page
│   ├── components/            # Reusable UI components
│   ├── lib/                   # Prisma client, auth config, utility functions
│   └── middleware.ts          # RBAC routing protection
├── docker-compose.yml         # Local development environment (Postgres, Redis)
├── next.config.js             # Security headers and Next.js configuration
└── package.json               # Dependencies and scripts
```

## 🚀 Getting Started (Local Development)

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Setup (100% Free)**:
   Create a `.env` file in the root directory. Get a free Resend API key at [resend.com/api-keys](https://resend.com/api-keys):
   ```env
   DATABASE_URL="postgresql://user:password@ep-xyz.neon.tech/neondb" # Free from Neon.tech or Supabase
   NEXTAUTH_SECRET="your-super-secret-random-32-char-string"
   NEXTAUTH_URL="http://localhost:3000" # Change to your Vercel URL in production
   
   # 100% FREE Email OTP (3,000 emails/month)
   RESEND_API_KEY="re_..." 
   RESEND_FROM_EMAIL="Kalinga Arts <onboarding@resend.dev>"
   ```

3. **Start Database**:
   ```bash
   docker-compose up -d
   ```

4. **Initialize & Seed Database**:
   ```bash
   npm run db:push
   npm run db:generate
   npm run db:seed  # Populates mock Odisha sellers, products, and founder account
   ```

5. **Run Development Server**:
   ```bash
   npm run dev
   ```
   Visit `http://localhost:3000`

## 🔌 Advanced Production Modules Implemented

1. **100% Free Email OTP Authentication** (`src/app/api/auth/[...nextauth]/route.ts`): 
   - Custom NextAuth credentials provider for passwordless email login.
   - Integrated with **Resend.com** (3,000 free emails/month, zero SMS costs).
   - Secure 15-minute OTP expiration and automatic database cleanup.
   - Beautiful, branded HTML email templates.

2. **Razorpay Route Split Payments** (`src/lib/razorpay.ts` & `src/app/api/checkout/route.ts`):
   - Automated fund splitting: Platform retains configurable commission/handling fees.
   - Seller payout is routed to their linked Razorpay account.
   - Cryptographic signature verification to prevent payment tampering.

3. **WhatsApp Business Automation** (`src/lib/whatsapp.ts` & `src/app/api/webhooks/whatsapp/route.ts`):
   - Meta Cloud API integration for template messages (Order Confirmed, Shipped, Delivered).
   - Multi-language support (English, Odia, Hindi) via dynamic template variables.
   - Webhook handler for delivery receipts and basic AI chatbot routing (e.g., "Track my order").

4. **AES-256-GCM Data Encryption** (`src/lib/encryption.ts`):
   - Encrypts seller bank details at rest.
   - Provides UI masking utility (`maskBankAccount`) to ensure financial privacy in dashboards.

## 🤖 AI & Interactive 3D Features (Phase 2 Implemented)

1. **360° Image Spin Viewer** (`src/components/3d/Product360Viewer.tsx`):
   - **Industry-Standard Solution**: Instead of expensive, slow AI 2D-to-3D generation, this uses a sequence of 12-24 photos taken at different angles (like Amazon/Flipkart).
   - **100% Free & Instant**: No AI API costs. Lightweight React component that stitches images into a buttery-smooth, drag-to-spin 360° experience.
   - **Mobile-Optimized**: Supports both mouse dragging and touch swiping for seamless mobile browsing.
   - **Auto-Fallback**: If a seller only uploads 1 image, it gracefully degrades to a standard static image display.

2. **AI Recommendation Engine Foundation** (`src/app/(customer)/products/[id]/page.tsx`):
   - Rule-based collaborative filtering that suggests similar products from the same category.
   - Integrated with the `ProductAnalytics` model to track views and conversions, paving the way for advanced ML models (e.g., matrix factorization).

3. **Database Seed Script** (`prisma/seed.ts`):
   - Instantly populates the database with realistic Odisha-first mock data: Founder account, SHG sellers, encrypted bank details, and sample products (Millets, Cashews, Handloom, Handicrafts).

## 🛍️ Core Marketplace Features Implemented

1. **Advanced Product Discovery** (`src/app/(customer)/products/page.tsx`):
   - Server-side rendering for lightning-fast initial loads and optimal SEO.
   - Dynamic filtering by Category, Price Range (Min/Max), Seller Tier (Bronze to Platinum), and Text Search.
   - Responsive grid layout with skeleton loading states and mobile-friendly filter accordions.

2. **Admin Order Management Dashboard** (`src/app/(admin)/orders/page.tsx`):
   - Centralized view of all platform orders across all sellers.
   - Real-time status tracking (Pending, Processing, Shipped, Delivered, Disputed).
   - Quick-action buttons for admins to confirm orders or escalate disputes.
   - High-level metrics dashboard showing pending, in-transit, delivered, and disputed order counts.

## 📱 Mobile-First Web & AI Chatbot Ecosystem

1. **Responsive Mobile-First Website**: 
   - The entire Next.js web application is built with a **mobile-first design philosophy** using Tailwind CSS.
   - Features touch-friendly interfaces, responsive grids, and mobile-optimized filter accordions.
   - Works perfectly as a Progressive Web App (PWA) on iOS and Android browsers, eliminating the need for a separate native app store download.

2. **WhatsApp AI Chatbot** (`src/app/api/webhooks/whatsapp-ai/route.ts`):
   - Intelligent, natural language processing for automated customer support.
   - **Context-Aware Responses**: Automatically fetches the user's latest order from the database when they ask "Where is my order?".
   - **Product Discovery**: Understands queries like "Show me handloom sarees" and returns curated, clickable product lists.
   - **Scalable Architecture**: Rule-based NLP foundation that can be easily upgraded to connect with OpenAI/Anthropic APIs for advanced conversational AI.

## 📈 Scalability Considerations

- **Database**: Indexed queries on `sellerId`, `customerId`, and `role`. Read replicas can be added for heavy catalog browsing.
- **Caching**: Redis integration planned for product listing pages and session storage to reduce DB load.
- **Media**: Product images should be served via a CDN (e.g., Cloudflare Images, AWS CloudFront) with WebP optimization.
- **Payments**: Platform holds funds in escrow. Payouts are triggered programmatically via payment gateway APIs (e.g., Razorpay Route) only after `OrderStatus.DELIVERED` + return window.

## 🚀 Automated CI/CD & Deployment

This project includes a fully automated GitHub Actions pipeline (`./.github/workflows/deploy.yml`) and Vercel configuration (`vercel.json`) for zero-downtime production deployments.

### How to Deploy Automatically:
1. **Push to GitHub**: Initialize a git repo and push your code to a GitHub repository.
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Kalinga Arts"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/kalinga-arts.git
   git push -u origin main
   ```
2. **Configure GitHub Secrets**: Go to your GitHub Repo > **Settings** > **Secrets and variables** > **Actions**. Add the following secrets:
   - `DATABASE_URL`: Your production PostgreSQL connection string.
   - `NEXTAUTH_SECRET`: A strong, random 32+ character string.
   - `NEXTAUTH_URL`: `https://kalingaarts.online`
   - `VERCEL_TOKEN`: Generate from [Vercel Account Settings > Tokens](https://vercel.com/account/tokens).
   - `VERCEL_ORG_ID`: Found in Vercel project settings.
   - `VERCEL_PROJECT_ID`: Found in Vercel project settings.
   - *(Add other API keys like `PAYMENT_GATEWAY_KEY_SECRET`, `ENCRYPTION_KEY`, etc.)*
3. **Watch it Deploy**: Every time you push to the `main` branch, GitHub Actions will automatically:
   - Run ESLint and TypeScript checks.
   - Build the Next.js application to catch compile errors.
   - Deploy the production build directly to Vercel.

## ⚠️ Production Deployment Checklist

- [ ] Rotate all default secrets and API keys.
- [ ] Enable MFA for all `ADMIN` and `FOUNDER` accounts.
- [ ] Configure Cloudflare WAF and DDoS protection.
- [ ] Set up automated database backups (daily).
- [ ] Configure monitoring (Sentry for errors, Datadog/New Relic for APM).
- [ ] Run penetration testing focusing on RBAC bypass and IDOR vulnerabilities.

---
*Built with a focus on empowering Odisha's artisans, farmers, and SHGs through secure, transparent, and modern technology. Official Domain: kalingaarts.online*