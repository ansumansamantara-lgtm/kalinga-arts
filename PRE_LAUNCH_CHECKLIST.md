# 🚀 Kalinga Arts: Pre-Launch Checklist

Use this checklist to verify every critical system before pushing your code to GitHub and deploying to Vercel. 

---

## 🔐 1. Environment Variables & Secrets
*Ensure all required variables are set in both your local `.env` and your Vercel/GitHub Secrets.*

- [ ] `DATABASE_URL` is set to a valid, free-tier PostgreSQL connection string (e.g., Neon.tech or Supabase).
- [ ] `NEXTAUTH_SECRET` is a strong, random 32+ character string (generate one using `openssl rand -base64 32`).
- [ ] `NEXTAUTH_URL` is set to `http://localhost:3000` for local dev, and your Vercel URL (e.g., `https://kalinga-arts.vercel.app`) for production.
- [ ] `RESEND_API_KEY` is added (Get your free key from [resend.com/api-keys](https://resend.com/api-keys)).
- [ ] `RESEND_FROM_EMAIL` is set (e.g., `Kalinga Arts <onboarding@resend.dev>`).
- [ ] `ENCRYPTION_KEY` is a secure 32-character string (used for masking seller bank details).
- [ ] `PAYMENT_GATEWAY_KEY_ID` and `PAYMENT_GATEWAY_KEY_SECRET` are added (use Razorpay Test keys for now).

---

## 🗄️ 2. Database & Initialization
*Verify the database schema is live and seeded with foundational data.*

- [ ] Run `npm run db:push` to sync the Prisma schema with your remote database.
- [ ] Run `npm run db:generate` to generate the Prisma Client.
- [ ] Run `npm run db:seed` to populate the database with:
  - [ ] 1 Founder account (Phone: `+919999999999` or via Email OTP).
  - [ ] 3 Mock Sellers (Koraput Organic, Sambalpuri Handloom, Cuttack Filigree).
  - [ ] 4 Mock Products with images and categories.
  - [ ] Global Platform Settings (5% commission, ₹15 handling fee).

---

## 📧 3. Authentication & Email OTP
*Test the 100% free passwordless login flow.*

- [ ] Start the dev server (`npm run dev`).
- [ ] Navigate to `/login`.
- [ ] Enter a real email address you have access to.
- [ ] Click "Send Login Code".
- [ ] Check your email inbox (and spam folder) for the Kalinga Arts OTP email.
- [ ] Enter the 6-digit code and verify you are successfully logged in and redirected.
- [ ] Verify the user was created in the database with the `CUSTOMER` role.

---

## 💳 4. Payment Gateway (Razorpay)
*Ensure the checkout flow works without charging real money.*

- [ ] Log in to your Razorpay Dashboard and ensure you are in **Test Mode**.
- [ ] Copy the Test `Key ID` and `Key Secret` to your `.env` file.
- [ ] Add a product to the cart and proceed to checkout.
- [ ] Verify the Razorpay payment modal opens.
- [ ] Use Razorpay's test card details (e.g., `4111 1111 1111 1111`, any future expiry, any CVV) to complete a mock payment.
- [ ] Verify the order status updates to `CONFIRMED` or `PENDING` in the database.

---

## 🛡️ 5. Security & Privacy Verification
*Confirm that sensitive data is protected according to OWASP standards.*

- [ ] **Seller Privacy**: Log in as a seller. Verify that bank account numbers are masked (e.g., `XXXX-XXXX-1234`) and the "Setup Payout" button is disabled until approved.
- [ ] **RBAC Middleware**: Try to manually navigate to `/founder/control-center` while logged in as a `CUSTOMER`. Verify you are redirected to `/unauthorized` or `/login`.
- [ ] **Headers**: Open browser DevTools > Network tab. Check the response headers for `Strict-Transport-Security`, `X-Frame-Options: SAMEORIGIN`, and `X-Content-Type-Options: nosniff`.

---

## 📱 6. Mobile & UX QA
*Ensure the website feels like a native app on mobile devices.*

- [ ] Open the website on a physical mobile phone (or use Chrome DevTools Device Toolbar).
- [ ] Verify the hamburger menu / mobile filters work on the `/products` page.
- [ ] Check that the "Add to Cart" buttons are easily tappable (not too small).
- [ ] Verify the 3D Product Viewer gracefully falls back to a standard image layout on products without a `.glb` model.
- [ ] Test the WhatsApp AI Chatbot webhook (if configured) by sending "Track my order" to your test number.

---

## 🚀 7. Deployment & CI/CD
*Prepare for automated, zero-downtime production deployment.*

- [ ] Initialize Git: `git init`, `git add .`, `git commit -m "Initial commit: Kalinga Arts"`.
- [ ] Create a new repository on GitHub and push the code: `git push -u origin main`.
- [ ] Go to Vercel, click **Add New Project**, and import your GitHub repository.
- [ ] In Vercel **Settings > Environment Variables**, paste all variables from your `.env` file.
- [ ] In GitHub **Settings > Secrets and variables > Actions**, add:
  - [ ] `VERCEL_TOKEN`
  - [ ] `VERCEL_ORG_ID`
  - [ ] `VERCEL_PROJECT_ID`
  - [ ] All other `.env` variables (DATABASE_URL, RESEND_API_KEY, etc.)
- [ ] Make a small change (e.g., update README) and push to `main`.
- [ ] Go to the **Actions** tab in GitHub and verify the `Lint`, `Build`, and `Deploy` jobs all pass (✅).

---

## 🎉 8. Final Go-Live Steps
*The moment of truth.*

- [ ] Visit your live Vercel URL (e.g., `https://kalinga-arts.vercel.app`).
- [ ] Perform one final end-to-end test: Sign up via Email OTP → Browse Products → Add to Cart → Mock Checkout.
- [ ] (Optional) Purchase your custom domain (`kalingaarts.online`) and connect it in Vercel **Settings > Domains**.
- [ ] Share the link with your first beta testers, sellers, or customers!

---

*Built with a focus on empowering Odisha's artisans, farmers, and SHGs through secure, transparent, and modern technology.*