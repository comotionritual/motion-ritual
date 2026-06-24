# Motion Ritual Website

Production-ready full-stack website for Motion Ritual built with Next.js App Router, Prisma ORM, Neon PostgreSQL, and Vercel deployment.

Live site:

```text
https://motionritual.vercel.app
```

Hidden admin login:

```text
https://motionritual.vercel.app/admin/login
```

## What This Website Includes

- Home page with cinematic landing section
- About page
- Services page powered by database records
- Portfolio page powered by database records
- Booking form connected to Neon PostgreSQL
- Contact form connected to Neon PostgreSQL
- Hidden admin login
- Protected admin dashboard
- Contact submissions table
- Booking requests table
- Portfolio create, edit, delete
- Testimonial create, edit, delete
- Service create, edit, delete
- SEO metadata
- Open Graph metadata
- Sitemap
- Robots.txt
- Vercel-ready configuration

## Main Tech Stack

- Next.js App Router
- React
- TypeScript
- Prisma
- Neon PostgreSQL
- Vercel
- Lucide icons

## Folder Structure

```text
app/                       Next.js pages and API routes
app/api/                   Backend API routes
app/admin/login/           Hidden admin login page
app/admin/dashboard/       Protected admin dashboard
components/                Reusable UI components
lib/                       Prisma, auth, validators, site settings
prisma/                    Prisma schema, seed, migrations
public/brand/              Motion Ritual images and logo
scripts/                   Helper scripts
```

## Important Files

```text
app/page.tsx               Home page
app/about/page.tsx         About page
app/services/page.tsx      Services page
app/portfolio/page.tsx     Portfolio page
app/booking/page.tsx       Booking page
app/contact/page.tsx       Contact page
app/globals.css            Full website styling
components/Nav.tsx         Header and hidden drawer menu
components/Footer.tsx      Footer
components/AdminDashboard.tsx
prisma/schema.prisma       Database schema
prisma/seed.ts             Starter services seed
.env.example               Example environment variables
vercel.json                Vercel config
```

## Environment Variables

Create these locally in `.env.local` and `.env`.

For Vercel, add the same keys in Project Settings -> Environment Variables.

```env
DATABASE_URL="your Neon pooled database URL"
DIRECT_URL="your Neon direct database URL"
ADMIN_EMAIL="admin@motionritual.co"
ADMIN_PASSWORD="your admin password"
AUTH_SECRET="a long random secret at least 32 characters"
NEXT_PUBLIC_SITE_URL="http://localhost:3000"
```

For Vercel production, use:

```env
NEXT_PUBLIC_SITE_URL="https://motionritual.vercel.app"
```

Do not commit `.env` or `.env.local` to GitHub.

## First Time Local Setup

Open PowerShell:

```powershell
cd "C:\Users\notso\OneDrive\Desktop\Motion Ritual"
```

Install dependencies:

```powershell
npm.cmd install
```

Generate Prisma client:

```powershell
npm.cmd run prisma:generate
```

Apply database migrations:

```powershell
npm.cmd run prisma:migrate
```

Seed starter services:

```powershell
npm.cmd run db:seed
```

Run the website:

```powershell
npm.cmd run dev
```

Open:

```text
http://localhost:3000
```

## Everyday Local Commands

Start development server:

```powershell
npm.cmd run dev
```

Build production version:

```powershell
npm.cmd run build
```

Run production server after build:

```powershell
npm.cmd run start
```

Generate Prisma client:

```powershell
npm.cmd run prisma:generate
```

Deploy database migrations:

```powershell
npm.cmd run prisma:migrate
```

Seed database:

```powershell
npm.cmd run db:seed
```

## Script Meaning

```json
"dev": "next dev"
```

Runs the website locally for development.

```json
"build": "prisma generate && next build"
```

Generates Prisma client and builds the website for production.

```json
"start": "next start"
```

Runs the production build locally after `npm.cmd run build`.

```json
"prisma:generate": "prisma generate"
```

Regenerates Prisma client after changing `prisma/schema.prisma`.

```json
"prisma:migrate": "prisma migrate deploy"
```

Applies checked-in database migrations to Neon.

```json
"db:seed": "tsx prisma/seed.ts"
```

Adds starter service records to the database.

## Admin Usage

Admin login is hidden from navigation.

Local admin URL:

```text
http://localhost:3000/admin/login
```

Production admin URL:

```text
https://motionritual.vercel.app/admin/login
```

Use:

```text
ADMIN_EMAIL
ADMIN_PASSWORD
```

from your environment variables.

After login you can:

- View dashboard statistics
- View contact submissions
- View booking requests
- Add portfolio items
- Edit portfolio items
- Delete portfolio items
- Add testimonials
- Edit testimonials
- Delete testimonials
- Add services
- Edit services
- Delete services

## Public Forms

Contact form submits to:

```text
/api/contact
```

Booking form submits to:

```text
/api/booking
```

Both store data in Neon PostgreSQL through Prisma.

## Backend API Routes

```text
POST /api/contact
POST /api/booking
POST /api/auth/login
POST /api/auth/logout
POST /api/admin/portfolio
PUT  /api/admin/portfolio/[id]
DELETE /api/admin/portfolio/[id]
POST /api/admin/testimonials
PUT  /api/admin/testimonials/[id]
DELETE /api/admin/testimonials/[id]
POST /api/admin/services
PUT  /api/admin/services/[id]
DELETE /api/admin/services/[id]
```

Admin API routes require login.

## Database Models

The Prisma schema contains:

```text
ContactSubmission
BookingRequest
PortfolioItem
Testimonial
Service
```

Enums:

```text
ProjectType
BudgetRange
```

## Vercel Deployment

1. Push code to GitHub.
2. Go to Vercel.
3. Import the GitHub repo.
4. Framework should be Next.js.
5. Build command:

```text
npm run build
```

6. Add environment variables:

```env
DATABASE_URL
DIRECT_URL
ADMIN_EMAIL
ADMIN_PASSWORD
AUTH_SECRET
NEXT_PUBLIC_SITE_URL
```

7. Deploy.

## Updating Website After Changes

After making code changes locally:

```powershell
git status
git add .
git commit -m "Update website"
git push
```

Vercel automatically redeploys after `git push`.

## Changing Website Content

Use the admin dashboard for content:

```text
https://motionritual.vercel.app/admin/login
```

Use the dashboard instead of editing code for:

- Services
- Portfolio
- Testimonials

Use code edits for:

- Layout
- Styling
- Navigation
- Page structure
- Form behavior
- Database schema

## Common Problems And Fixes

### DATABASE_URL Error

Problem:

```text
Environment variable not found: DATABASE_URL
```

Fix:

Create `.env.local` and `.env` with:

```env
DATABASE_URL="..."
DIRECT_URL="..."
```

Then restart:

```powershell
npm.cmd run dev
```

### Prisma DLL Locked On Windows

Problem:

```text
EPERM: operation not permitted, rename query_engine-windows.dll.node
```

Fix:

Stop the running dev server with `Ctrl + C`, then run:

```powershell
npm.cmd run build
```

### Vercel Domain Is Wrong

If the site opens as:

```text
motion-ritual.vercel.app
```

but you want:

```text
motionritual.vercel.app
```

Go to:

```text
Vercel Project -> Settings -> General -> Project Name
```

Rename project to:

```text
motionritual
```

Then update:

```env
NEXT_PUBLIC_SITE_URL="https://motionritual.vercel.app"
```

Redeploy.

### Environment Variables In Vercel

Do not paste all variables into one value box.

Either use **Import .env**, or add one by one:

```text
Key: DATABASE_URL
Value: postgresql://...
```

```text
Key: DIRECT_URL
Value: postgresql://...
```

and so on.

### Admin Login Not Visible

This is intentional.

Admin is hidden from the navbar, footer, and sitemap.

Use direct URL:

```text
/admin/login
```

## Security Notes

- Rotate Neon database password if it was shared anywhere.
- Rotate admin password if it was shared anywhere.
- Use a long random `AUTH_SECRET`.
- Do not commit `.env` or `.env.local`.
- Use Vercel Environment Variables for production secrets.

## Before Production Checklist

- `npm.cmd run build` passes locally
- Vercel environment variables are set
- `NEXT_PUBLIC_SITE_URL` uses live URL
- Neon database is reachable
- Admin login works
- Contact form stores submissions
- Booking form stores requests
- Sitemap opens at `/sitemap.xml`
- Robots opens at `/robots.txt`
