# 🧾 PROJECT AUDIT REPORT

Project root audited: `E:\proXpert-realEstate\proxpert`

Audit date: 2026-04-02

## ✅ Completed Features

### Public Website
- **Home page layout (premium UI)**: Hero + search CTA + featured section + “Why choose” + testimonials  
  - File: `src/app/page.tsx`
- **Featured properties (dynamic, API-driven)**: Fetches latest properties and shows skeleton loading and toast on error  
  - File: `src/components/home/FeaturedProperties.tsx`
  - API: `src/app/api/properties/route.ts` (GET)
- **Property listing page (dynamic, filters, sorting, pagination UI)**  
  - Files: `src/app/properties/page.tsx`, `src/app/properties/PropertiesClient.tsx`
  - Filters present in UI: location, type, min/max price; sorting: latest, price asc/desc; pagination controls.
  - Loading skeletons and toast error handling included.
- **Property details page (dynamic)**: Gallery, amenities display, Google map embed, inquiry form, call/WhatsApp CTAs  
  - File: `src/app/properties/[id]/page.tsx`
  - Gallery: `src/components/property/PropertyGallery.tsx`
  - Inquiry submission: `POST /api/inquiries`
- **About page**: Business intro + address + phone + Google map embed  
  - File: `src/app/about/page.tsx`
- **Contact page**: Contact form + Google map embed  
  - File: `src/app/contact/page.tsx`
  - Stores contact form submissions as `Inquiry` via `POST /api/inquiries`
- **Global navbar/footer**: Sticky navbar, global footer; hidden in admin routes  
  - Files: `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`
- **WhatsApp floating button**: Visible on public pages and hidden in `/admin/*`  
  - File: `src/components/marketing/WhatsAppFloating.tsx`
- **Toasts**: Global toaster configured  
  - File: `src/components/ui/ToasterProvider.tsx`

### Admin Panel
- **Admin login (JWT cookie)**: Validates credentials, sets HttpOnly cookie  
  - UI: `src/app/admin/login/page.tsx`
  - API: `src/app/api/admin/login/route.ts`
  - Auth helpers: `src/lib/adminAuth.ts`
- **Protected admin routes**: Server-side redirect to `/admin/login` if unauthenticated  
  - File: `src/app/admin/(protected)/layout.tsx`
- **Dashboard stats**: Shows total properties + total inquiries (client-fetched)  
  - File: `src/app/admin/(protected)/page.tsx`
- **Property management (CRUD)**:
  - List + delete: `src/app/admin/(protected)/properties/page.tsx` calls `DELETE /api/properties/[id]`
  - Create: `src/app/admin/(protected)/properties/new/page.tsx` calls `POST /api/properties`
  - Edit: `src/app/admin/(protected)/properties/[id]/edit/page.tsx` calls `PUT /api/properties/[id]`
  - APIs: `src/app/api/properties/route.ts` (GET/POST), `src/app/api/properties/[id]/route.ts` (GET/PUT/DELETE)
- **Multiple image upload** (admin-only): Upload endpoint returns URL(s), Cloudinary supported with local fallback  
  - API: `src/app/api/upload/route.ts`
  - Cloudinary/local logic: `src/lib/uploadImage.ts`
- **Inquiry management (view all)**: Admin page reads all inquiries via protected GET endpoint  
  - UI: `src/app/admin/(protected)/inquiries/page.tsx`
  - API: `src/app/api/inquiries/route.ts` (GET protected)
- **Settings (business info in DB)**: Update business name/phone/address/logo URL  
  - UI: `src/app/admin/(protected)/settings/page.tsx`
  - API: `src/app/api/business/route.ts` (GET public, PUT protected)
  - Model: `BusinessInfo` in `prisma/schema.prisma`

### Backend / Validation
- **Zod validation** for login, properties CRUD payloads, listing query params, inquiries, business info  
  - File: `src/lib/validators.ts`
- **Password hashing** using bcrypt  
  - Login check: `src/app/api/admin/login/route.ts`
  - Seed admin: `prisma/seed.ts`

### Database
- **Prisma schema models + relations**: `Property` ↔ `PropertyImage` (cascade), `Inquiry` optional relation to `Property`, `AdminUser`, `BusinessInfo`  
  - File: `prisma/schema.prisma`
- **Seed script** creates/upserts admin user and business info  
  - File: `prisma/seed.ts`

## ⚠️ Partially Implemented

### Public Website
- **Business info “dynamic everywhere”**
  - **Working**: Business info exists in DB and is editable via Admin Settings (`/admin/settings` + `PUT /api/business`).
  - **Missing**: Public pages and layout components mostly use hardcoded constants instead of reading `GET /api/business`.
  - Files:
    - Hardcoded phone/address: `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`, `src/app/about/page.tsx`, `src/app/contact/page.tsx`, `src/app/page.tsx`, `src/components/marketing/WhatsAppFloating.tsx`
    - Business API exists: `src/app/api/business/route.ts`

### Property Listing (Filters / Pagination)
- **Working**: Filter UI + query-string navigation; API supports filtering and sorting; pagination uses `page` + `pageSize`.
- **Missing / Weaknesses**:
  - Location “contains” is **case-sensitive** in Prisma query (no `mode: "insensitive"` support in current Prisma types).  
    - File: `src/app/api/properties/route.ts`
  - Page does **two fetches** for the same data (items + meta), increasing latency and load.  
    - File: `src/app/properties/PropertiesClient.tsx` (one fetch in items effect, another in meta effect)

### Admin Dashboard Stats
- **Working**: Counts displayed.
- **Missing / Weaknesses**:
  - No dedicated stats endpoint; it fetches `/api/inquiries` (full list) to count, which does not scale.  
    - File: `src/app/admin/(protected)/page.tsx`

### Property Image Upload
- **Working**: Upload works for Cloudinary or local fallback; admin-only protection is enforced.
- **Missing / Weaknesses**:
  - No file size limits / no mime-type allowlist enforcement at API level (beyond Cloudinary defaults / browser selection).  
    - Files: `src/app/api/upload/route.ts`, `src/lib/uploadImage.ts`
  - Local upload stores in `public/uploads` without cleanup/lifecycle management.  
    - File: `src/lib/uploadImage.ts`

### Admin Auth UX
- **Working**: Login, protected pages, cookie set.
- **Missing**:
  - No logout endpoint or UI (“sign out”).  
    - Auth helper exists (`clearAdminTokenCookie`) but unused: `src/lib/adminAuth.ts`
  - No “change password” or admin user management UI.

## ❌ Missing Features

### Admin Panel Requirements (from spec)
- **Settings: update logo** is present, but there is **no usage of logo on public navbar/footer** (logo is not rendered anywhere).
  - Admin setting works: `src/app/admin/(protected)/settings/page.tsx`
  - Public UI does not consume it: `src/components/layout/Navbar.tsx`, `src/components/layout/Footer.tsx`
- **Secure API routes: protect admin routes**
  - Partially met (cookie auth), but missing hardening items listed in Security section (CSRF, rate limiting, etc.).

### SEO / Marketing Requirements
- **SEO optimization** is minimal:
  - Only global metadata is set; no per-page metadata (`/properties`, `/properties/[id]`), no OpenGraph/Twitter tags, no canonical URLs, no sitemap/robots.  
  - File: `src/app/layout.tsx`

### UX Enhancements from spec
- **Smooth animations**: `framer-motion` is installed but not used anywhere in the UI.  
  - Dependency: `package.json`
- **Loading skeletons**: Present on listing/details/featured sections, but not everywhere (e.g., admin lists use basic “Loading...” in places).  
  - Example: `src/app/admin/(protected)/inquiries/page.tsx`

### Auth Alternatives
- **JWT or simple session**: Implemented JWT cookie only; no session-based auth option toggle.

## 🐞 Bugs / Issues Found

- **Admin dashboard uses `<a href>` for internal navigation** (minor; causes full page reload and loses SPA feel)
  - File: `src/app/admin/(protected)/page.tsx` (links to `/admin/properties` and `/admin/inquiries`)
- **Price formatting inconsistent**
  - Property details formats price as INR (`₹ …`)  
    - File: `src/app/properties/[id]/page.tsx`
  - Listing cards show `price` as raw string from API (often `"3500000"` without formatting).
    - Files: `src/components/property/PropertyCard.tsx`, `src/components/home/FeaturedProperties.tsx`, `src/app/properties/PropertiesClient.tsx`
- **API `GET /api/inquiries` has unused `req` param**
  - File: `src/app/api/inquiries/route.ts`

## 🔒 Security Issues

### High Risk / Should Fix
- **No CSRF protection** on admin cookie-based endpoints (`POST /api/properties`, `PUT/DELETE /api/properties/[id]`, `POST /api/upload`, `PUT /api/business`).
  - Cookie is `SameSite=lax`, which reduces risk but does not eliminate CSRF for all cases.
  - Files: `src/lib/adminAuth.ts`, `src/app/api/*`
- **No rate limiting / brute-force protection** for admin login
  - File: `src/app/api/admin/login/route.ts`
- **No audit logging** for admin actions (create/update/delete properties, uploads, settings).

### Medium Risk
- **JWT session invalidation not supported**
  - No token blacklist, no logout, no “rotate secret”, no session store.
  - Files: `src/lib/adminAuth.ts`, missing `/api/admin/logout`
- **Upload endpoint accepts any File** (no explicit mime-type/size validation).
  - File: `src/app/api/upload/route.ts`

## ⚡ Performance Issues

- **Duplicate fetch** on `/properties` (items + meta) doubles network calls
  - File: `src/app/properties/PropertiesClient.tsx`
- **`<img>` used everywhere instead of `next/image`**
  - This affects LCP, responsive sizing, and optimization.
  - Files: `src/components/property/PropertyCard.tsx`, `src/components/property/PropertyGallery.tsx`, and several admin pages.
- **Client-only data fetching for core pages**
  - Featured properties and property details load after hydration; not SSR/streamed.
  - Files: `src/components/home/FeaturedProperties.tsx`, `src/app/properties/[id]/page.tsx`

## 🎨 UI/UX Improvements

- **Business data consistency**
  - Replace hardcoded phone/address in UI with `GET /api/business` so admin settings actually reflect on the public site.
  - Affects navbar/footer/home/about/contact/WhatsApp button.
- **Accessibility**
  - Many interactive elements are okay, but overall lacks:
    - Skip-to-content link
    - Consistent focus styles across all interactive components
    - Better aria labels on some icon-like buttons (e.g., navbar mobile “↗” button)
  - File: `src/components/layout/Navbar.tsx`
- **Admin UX**
  - Add logout button, and possibly confirm success messages after updates.
  - Add search/filter in admin property list and inquiries list.

## 🗄️ Database Issues

- **Schema completeness vs spec**
  - Spec-required models exist: `Property`, `PropertyImage`, `Inquiry`, `AdminUser`. ✅
  - Additional `BusinessInfo` exists to support Settings. ✅
- **Amenities stored as `Json`**
  - Works, but UI treats it as string/array interchangeably. Standardize to `string[]` consistently.
  - Files: `prisma/schema.prisma`, `src/lib/validators.ts`, admin create/edit pages.
- **No explicit indexes beyond FK indexes**
  - If you expect large listings, consider indexes on `Property.location`, `Property.type`, `Property.createdAt`, `Property.price`.
  - File: `prisma/schema.prisma` (missing `@@index` on those columns)

## 🚀 Recommended Next Steps (PRIORITY BASED)

### 1) High Priority
1. **CSRF protection for cookie-auth admin routes**
   - Implement CSRF token (double-submit cookie or header token).
   - Applies to: `POST /api/upload`, `POST /api/properties`, `PUT/DELETE /api/properties/[id]`, `PUT /api/business`.
2. **Add logout**
   - `POST /api/admin/logout` calling `clearAdminTokenCookie()`
   - Add logout button in admin sidebar.
3. **Public site should consume `BusinessInfo` dynamically**
   - Replace hardcoded constants with fetch from `/api/business` (or server component fetch).
4. **Rate limiting / brute-force protection on login**
   - Add IP-based throttling (or simple in-memory limiter if single instance).

### 2) Medium Priority
1. **Fix `/properties` double-fetch**
   - Use a single request response for both list and meta.
2. **Adopt `next/image`**
   - Migrate major images (property cards, gallery).
   - Configure allowed remote domains if using Cloudinary/Unsplash.
3. **Improve admin dashboard stats efficiency**
   - Add `/api/admin/stats` that returns counts via `count()` queries.

### 3) Low Priority
1. **SEO expansion**
   - Per-page metadata, OpenGraph images, sitemap/robots.
2. **UI polish**
   - Use `framer-motion` for subtle transitions (already installed).
3. **Admin search**
   - Add search/filter to properties and inquiries tables.

