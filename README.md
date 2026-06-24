# Motion Ritual

Full-stack Next.js App Router website for Motion Ritual with Prisma, Neon PostgreSQL, protected admin management, contact submissions, booking requests, dynamic services, portfolio, testimonials, sitemap, and robots support.

## Setup

1. Copy `.env.example` to `.env.local`.
2. Set `DATABASE_URL`, `DIRECT_URL`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET`, and `NEXT_PUBLIC_SITE_URL`.
3. Run `npm install`.
4. Run `npx prisma migrate dev --name init`.
5. Run `npm run db:seed`.
6. Run `npm run dev`.

## Admin Password

`ADMIN_PASSWORD` can be plain text, or a bcrypt hash generated with:

```bash
node scripts/hash-admin-password.mjs "your-strong-password"
```

## Vercel

Add the same environment variables in Vercel. The build command is `npm run build`. Run `npx prisma migrate deploy` after connecting the Neon database.
