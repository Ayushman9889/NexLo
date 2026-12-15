# NexLo

Discover neighborhood shops around you, browse real in-store products, and order directly via **WhatsApp** or **call**—with zero commissions and zero payment gateways.

## Tech Stack
- **Framework:** Next.js 16 (App Router) + TypeScript
- **Styling & UI:** Tailwind CSS v4, Framer Motion, Lucide React
- **Forms & Validation:** React Hook Form + Zod
- **Database & ORM:** Supabase PostgreSQL + Drizzle ORM (`postgres`)
- **Auth & Storage:** Supabase Auth (`@supabase/ssr`) + Supabase Storage (`nexlo-media` bucket)
- **Maps & PWA:** Google Maps Embed & Directions + Installable Web App (`manifest.webmanifest`, `sw.js`)

## Local Development

1. Copy `.env.example` to `.env.local` and fill in your Supabase keys:
   ```bash
   cp .env.example .env.local
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Push the schema and seed initial stores:
   ```bash
   npm run db:push
   npm run db:seed
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Deploying to Vercel
1. Push your repository to GitHub (`main` branch).
2. Import the project in **Vercel**.
3. Add these environment variables in Vercel Project Settings:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
   - `DATABASE_URL` (Supabase Transaction-mode pooler URI on port `6543`)
   - `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` *(optional)*
4. Deploy—Vercel will build and serve NexLo over HTTPS (enabling GPS detection and mobile PWA installation).
