# Professional Fund Management Platform

A modern full-stack SaaS-style fund management application built with Next.js 16, TypeScript, Tailwind CSS, Prisma, PostgreSQL, NextAuth, React Query, Recharts, and Zod.

## Features

- Email/password authentication with hashed passwords using bcrypt
- Admin and user roles with protected routes and role-based access
- User registration and login pages
- Admin dashboard with user management, asset control, and audit logs
- Flexible asset system with amount and asset name
- Responsive dashboard layout with dark/light theme support
- Search, filter, loading states, modal interactions, and toast notifications

## Setup

1. Copy environment variables:

```bash
cp .env.example .env
```

2. Update `.env` with your PostgreSQL connection string, a secure `NEXTAUTH_SECRET`, and the correct `NEXTAUTH_URL` for your deployment.

3. Install dependencies:

```bash
npm install
```

4. Generate Prisma client and apply the schema:

```bash
npm run prisma:generate
npm run prisma:migrate
```

5. Seed the database:

```bash
npm run prisma:seed
```

6. Start the development server:

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

## Admin access

All admin access is under `/adminIRL` (not linked from the public site). Log in there — once signed in, the dashboard appears on the same page. Sub-pages: `/adminIRL/users`, `/adminIRL/activity`, `/adminIRL/settings`.

Set your private admin credentials in `.env`:

- `ADMIN_EMAIL` — email used to sign in
- `ADMIN_USERNAME` — username also accepted at login
- `ADMIN_PASSWORD` — your secret password (only stored hashed in the database)

After changing admin credentials, sync them to the database:

```bash
npm run prisma:seed
```

## Demo user account

- User: `alex@gmail.com` / `User1234!`

## Project structure

- `src/app` — application pages and API routes
- `src/components` — UI components and dashboard layouts
- `src/lib` — shared helpers, Prisma client, auth config, and fetch utilities
- `prisma` — database schema, migrations, and seed script

## Vercel deployment

1. Import the GitHub repo into Vercel.
2. In Vercel project settings, add these environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `ADMIN_EMAIL`
   - `ADMIN_USERNAME`
   - `ADMIN_PASSWORD`
3. Leave the build command as `npm run build` (or Vercel will use it automatically).

> `netlify.toml` is ignored by Vercel and does not affect deployment.

## Notes

- Admin and secure API routes are protected with `middleware.ts`
- Authentication is powered by NextAuth credentials with JWT sessions
- Validation uses Zod both client-side and server-side
- React Query is used for data fetching, caching, and mutation management
