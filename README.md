# ProXpert Real Estate (Next.js + Prisma + MySQL)

Single Next.js app (App Router) that includes:

- Public site: Home, Properties listing, Property details, About, Contact
- Admin panel under `/admin` with JWT auth (HttpOnly cookie)
- Backend via Next.js Route Handlers under `/app/api/*`
- MySQL + Prisma ORM
- Image upload via Cloudinary (with local `public/uploads` fallback)

## 1) Prerequisites

1. Node.js 18+ (tested with Node 24)
2. A running MySQL database

## 2) Environment Variables

Edit `./.env` inside this folder (`E:/proXpert-realEstate/proxpert/.env`).

Required:

```bash
DATABASE_URL="mysql://USER:PASSWORD@HOST:3306/DATABASE_NAME"
ADMIN_JWT_SECRET="replace-with-a-long-random-secret"
```

Optional (admin seed):

```bash
ADMIN_USERNAME="admin"
ADMIN_PASSWORD="admin123"
```

Optional (business settings seed):

```bash
PROXPERT_NAME="ProXpert"
PROXPERT_PHONE="8409700152"
PROXPERT_ADDRESS="Ahmad khani puraini bhagalpur bihar india 812005"
PROXPERT_LOGO_URL="https://example.com/logo.png"
```

Optional (Cloudinary upload):

```bash
CLOUDINARY_CLOUD_NAME="..."
CLOUDINARY_API_KEY="..."
CLOUDINARY_API_SECRET="..."
```

If Cloudinary is not configured, image uploads will be saved locally to `public/uploads`.

## 3) Prisma

1. Generate Prisma client:

```bash
npm run prisma:generate
```

2. Apply migrations:

```bash
npm run prisma:migrate
```

Note: this environment doesn’t have valid MySQL credentials, so I included a scaffold migration SQL file under `prisma/migrations/` for reference. For a real install, run `prisma:migrate` after updating `DATABASE_URL` to working credentials.

3. Seed initial data (admin user + business settings):

```bash
npm run prisma:seed
```

Default admin credentials (only if you didn’t change env vars):
- Username: `admin`
- Password: `admin123`

## 4) Run (Dev)

```bash
npm run dev
```

Open:
- Public: `http://localhost:3000/`
- Admin login: `http://localhost:3000/admin/login`

## 5) API Endpoints Implemented

Public:
- `GET /api/properties`
- `GET /api/properties/[id]`
- `POST /api/inquiries`
- `GET /api/business`

Admin (JWT cookie required):
- `POST /api/admin/login`
- `POST /api/upload`
- `POST /api/properties`
- `PUT /api/properties/[id]`
- `DELETE /api/properties/[id]`
- `GET /api/inquiries`
- `PUT /api/business`

