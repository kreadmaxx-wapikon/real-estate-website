# ProXpert Real Estate SaaS - Launch Audit Report

Date: 2026-04-08  
Audit Type: Complete read-only feature and architecture audit  
Scope: Frontend UI, backend APIs, auth/security, Prisma schema, route protection, public flows

---

## ✅ Fully Implemented

### 1) Admin Authentication (Login/JWT/Logout)
- **Proof files**
  - `src/app/api/admin/login/route.ts`
  - `src/lib/adminAuth.ts`
  - `src/app/api/admin/logout/route.ts`
  - `src/app/admin/login/page.tsx`
- **Flow evidence (UI -> API -> Backend -> DB -> Response)**
  - Admin login page submits credentials to `POST /api/admin/login`.
  - API validates via `adminLoginSchema` (`src/lib/validators.ts`), fetches admin via Prisma (`prisma.adminUser.findUnique`), verifies password with `bcrypt.compare`.
  - On success, backend issues JWT (`signAdminJwt`) and sets HttpOnly cookie (`setAdminTokenCookie`), plus CSRF cookie.
  - Logout endpoint clears auth and CSRF cookies and returns `{ ok: true }`.

### 2) Admin Route Protection
- **Proof files**
  - `src/app/admin/(protected)/layout.tsx`
  - `src/lib/adminAuth.ts`
- **Flow evidence**
  - Protected layout calls `requireAdmin()`.
  - Missing/invalid session redirects to `/admin/login`.
  - Admin pages render only when authenticated.

### 3) Property CRUD (Admin End-to-End)
- **Proof files**
  - UI:
    - `src/app/admin/(protected)/properties/new/page.tsx`
    - `src/app/admin/(protected)/properties/[id]/edit/page.tsx`
    - `src/app/admin/(protected)/properties/page.tsx`
  - API:
    - `src/app/api/properties/route.ts` (POST + public GET list)
    - `src/app/api/properties/[id]/route.ts` (GET/PUT/DELETE)
  - DB:
    - `prisma/schema.prisma` models `Property`, `PropertyImage`
- **Flow evidence**
  - Create/Edit forms submit payload -> API validates with Zod -> Prisma write/update transaction -> response used by UI.
  - Delete action -> API DELETE -> `prisma.property.delete`.

### 4) Image Upload System (Admin)
- **Proof files**
  - `src/app/api/upload/route.ts`
  - `src/lib/uploadImage.ts`
- **Flow evidence**
  - Admin-only endpoint checks auth + CSRF.
  - FormData image files validated (type/size) then uploaded; URLs returned for property forms.

### 5) Public Listing + Details + Search
- **Proof files**
  - Listing:
    - `src/app/properties/page.tsx`
    - `src/app/properties/PropertiesClient.tsx`
  - Details:
    - `src/app/properties/[id]/page.tsx`
    - `src/app/properties/[id]/PropertyDetailsClient.tsx`
  - Search:
    - `src/components/home/PropertySearchBar.tsx`
    - `src/app/api/properties/route.ts`
  - DB:
    - `prisma/schema.prisma` `Property` / `PropertyImage`
- **Flow evidence**
  - UI query params -> API `propertiesQuerySchema` parse -> Prisma filters/sort/pagination -> JSON -> rendered cards/details.

### 6) Lead Capture + Storage + Admin Viewing
- **Proof files**
  - Public forms:
    - `src/app/contact/page.tsx`
    - `src/app/properties/[id]/PropertyDetailsClient.tsx`
  - API:
    - `src/app/api/inquiries/route.ts` (POST + admin GET)
  - DB:
    - `prisma/schema.prisma` model `Inquiry`
  - Admin UI:
    - `src/app/admin/(protected)/inquiries/page.tsx`
- **Flow evidence**
  - Inquiry form submit -> API validates `inquiryCreateSchema` -> `prisma.inquiry.create` -> success response.
  - Admin inquiry page fetches protected GET endpoint -> Prisma list -> render.

### 7) SEO Basics
- **Proof files**
  - `src/app/layout.tsx`
  - `src/app/properties/page.tsx`
  - `src/app/properties/[id]/page.tsx`
  - `src/app/sitemap.ts`
  - `src/app/robots.ts`
- **Flow evidence**
  - Server metadata and OG data emitted.
  - Dynamic property metadata generated from DB.
  - Sitemap/robots endpoints exist.

---

## ⚠️ Partially Implemented

### 1) Authentication System (SaaS-level)
- **What exists**
  - Admin-only login/logout/JWT session.
- **What is missing**
  - Registration flow, OTP/email verification, buyer/seller login.
- **File references**
  - `src/lib/adminAuth.ts`
  - `src/app/api/admin/login/route.ts`
  - `src/app/api/admin/logout/route.ts`
  - `prisma/schema.prisma`
- **Where flow breaks**
  - No UI/API/DB path for non-admin users.

### 2) RBAC
- **What exists**
  - Admin/non-admin checks on admin pages and protected APIs.
- **What is missing**
  - Roles (`admin/seller/buyer`), role claims, backend role checks.
- **File references**
  - `prisma/schema.prisma` (`AdminUser` only, no roles)
  - `src/app/admin/(protected)/layout.tsx`
  - Protected APIs (`/api/properties` POST/PUT/DELETE, `/api/upload`, `/api/business`, etc.)
- **Where flow breaks**
  - No role-based separation beyond admin presence.

### 3) Property Status Lifecycle
- **What exists**
  - Property CRUD and listing visibility.
- **What is missing**
  - Persisted status field (`active/inactive/draft/approved/sold`) and transition logic.
- **File references**
  - `prisma/schema.prisma` (`Property` has no status field)
  - property APIs in `src/app/api/properties/*`
- **Where flow breaks**
  - No status enforcement in DB/API/UI.

### 4) Seller Dashboard
- **What exists**
  - Admin dashboard pages.
- **What is missing**
  - Seller auth/domain model, seller-owned listings, seller lead panel, seller analytics.
- **File references**
  - Admin pages only: `src/app/admin/(protected)/**`
  - No seller-specific pages/models discovered.
- **Where flow breaks**
  - Seller actor does not exist in schema or routing.

### 5) Lead Management Workflow
- **What exists**
  - Inquiry creation and admin listing.
- **What is missing**
  - Status updates, assignment, notes, archival/close actions.
- **File references**
  - `src/app/api/inquiries/route.ts` (POST + GET only)
  - `prisma/schema.prisma` (`Inquiry` lacks workflow fields)
- **Where flow breaks**
  - No lead lifecycle mutation path.

### 6) Admin Panel Completeness
- **What exists**
  - Properties, inquiries list, settings, basic stats.
- **What is missing**
  - User management and property approval/moderation.
- **File references**
  - `src/app/admin/(protected)/page.tsx`
  - `src/app/admin/(protected)/properties/**`
  - `src/app/admin/(protected)/inquiries/page.tsx`
  - `src/app/admin/(protected)/settings/page.tsx`
- **Where flow breaks**
  - Missing APIs/pages/schema for user admin and moderation state machine.

### 7) Session Hardening
- **What exists**
  - JWT cookie with expiry and DB re-check of admin id.
- **What is missing**
  - Revocation/versioning/session inventory.
- **File references**
  - `src/lib/adminAuth.ts`
- **Where flow breaks**
  - No server-side invalidation mechanism beyond cookie deletion/expiry.

---

## ❌ Missing Features

### 1) Registration (email/OTP)
- **Confirmation**
  - No register/signup/OTP UI, APIs, or schema fields found.

### 2) Buyer/Seller Identity Domain
- **Confirmation**
  - No buyer/seller models in `prisma/schema.prisma`.
  - No buyer/seller auth routes or pages found.

### 3) Subscription & Payment System
- **Confirmation**
  - No plan/subscription/payment models in `prisma/schema.prisma`.
  - No payment/webhook routes under `src/app/api`.
  - No Stripe/Razorpay packages in `package.json`.

### 4) Multi-role Backend Authorization
- **Confirmation**
  - No role claim in auth payload; no role guards in route handlers.

### 5) Property Approval/Moderation
- **Confirmation**
  - No approval-related DB fields or APIs/pages.

### 6) Global Next Middleware Protection
- **Confirmation**
  - No `src/middleware.ts`.

---

## 🧠 Critical Issues

### 1) Default Password Fallback in Seed (High)
- **File**
  - `prisma/seed.ts` (`ADMIN_PASSWORD ?? "admin123"`)
- **Risk**
  - Weak default credential if deployment env is not set correctly.

### 2) In-memory Rate Limiting Only (Medium)
- **File**
  - `src/lib/rateLimit.ts`
- **Risk**
  - Process-local `Map` is ineffective across multi-instance/serverless scale.

### 3) Raw Error Message Exposure (Medium)
- **Files**
  - `src/app/api/admin/login/route.ts`
  - `src/app/api/properties/route.ts`
  - `src/app/api/properties/[id]/route.ts`
  - `src/app/api/inquiries/route.ts`
  - `src/app/api/business/route.ts`
- **Risk**
  - Internal validation/runtime messages can leak to clients.

### 4) CSRF Applied to Admin GET Endpoints (Low-Medium Operational Risk)
- **Files**
  - `src/app/api/admin/stats/route.ts`
  - `src/app/api/inquiries/route.ts` (GET)
- **Risk**
  - Increased client friction and caching limitations; not a direct exploit.

### 5) Upload Validation Depth (Low-Medium)
- **File**
  - `src/app/api/upload/route.ts`
- **Risk**
  - MIME + size checks only; no deeper content inspection.

---

## 🏗️ Architecture Review

### API Design Consistency
- REST route handlers are consistent and readable (`GET/POST/PUT/DELETE` with clear resource boundaries).
- Validation via Zod is systematically used in core write/query flows.

### Database Structure Quality
- Minimal and coherent for current admin-CMS scope:
  - `Property` ↔ `PropertyImage` ↔ `Inquiry`, plus `AdminUser` and `BusinessInfo`.
- Relationship behaviors are defined (`Cascade`/`SetNull`) and valid.

### Scalability Problems
- No explicit indexes for key listing filters/sorts (`location`, `type`, `price`, `createdAt`) on `Property`.
- In-memory rate limiter does not scale horizontally.
- Current identity model is single-role admin-focused, not SaaS multi-actor ready.

### Design Pattern Risks
- Cross-cutting concerns (auth/CSRF/error serialization) are repeated route-by-route.
- This increases maintenance drift risk as route count grows.

---

## 🚀 SAFE IMPROVEMENTS (NON-BREAKING ONLY)

> These are operational hardening and additive safeguards that can be introduced without changing current user-facing behavior.

- Add non-invasive **audit logging** for admin actions (auth attempts, property writes, settings updates).
- Add **DB indexes** for existing query patterns used in property listing APIs.
- Standardize API **error envelope** (generic outward message + server-side logging).
- Add deployment guardrails: strict **required env var checks** and seed-time warnings for weak/default admin password.
- Add architecture documentation for current admin-only model and future role expansion boundaries.

---

## Final Launch Verdict

The application is **launch-ready as an admin-operated real estate platform MVP** (admin CMS + public browsing + inquiry capture), but **not launch-ready as full Real Estate SaaS** per checklist due to missing multi-role identity, seller workflows, and billing/subscriptions.

