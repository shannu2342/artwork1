# Limitless Art MERN Website

A fully responsive MERN website for Limitless Art with:

- Public website sections:
  - Who We Are
  - What We Do
  - About Our Team
  - Gallery
  - Workshop
  - Registration
  - Mission & Vision
- Admin dashboard at `/admin`
- CRUD management for sections, posts, workshops, gallery, team, and registrations
- PDF brand adaptation (logo + color system)

## 1) Backend setup

```bash
cd server
cp .env.example .env
npm install
```

Set your MongoDB URL and JWT secret in `.env`.

### Seed initial data

```bash
npm run seed
```

### Start backend

```bash
npm run dev
```

Backend runs on `http://localhost:5000`.

## 2) Frontend setup

```bash
cd ../client
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.

## 3) Admin login

Use credentials from backend `.env`:

- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`

Open `http://localhost:5173/admin`.

## Notes

- Static brand/media images are in `client/public/assets/media`.
- Uploaded admin images are stored in `server/uploads` and served from `/uploads/...`.
