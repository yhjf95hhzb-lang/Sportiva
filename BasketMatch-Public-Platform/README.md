# BasketMatch — Public platform foundation

This is a deployable Next.js starter for the BasketMatch public platform concept. It is **not yet a complete production marketplace**: authentication, database writes, applications, notifications, moderation and admin permissions require a Supabase project and implementation/configuration.

## Run locally
1. Install Node.js 20+
2. `npm install`
3. `npm run dev`
4. Open http://localhost:3000

## Deploy to Render
1. Push this folder to a GitHub repository.
2. In Render choose **New + → Blueprint** and connect the repository.
3. Render reads `render.yaml` and builds the Next.js app.
4. Attach a custom domain later if desired. Future deployments to the same service keep the same URL.

## Supabase production setup still required
Create a Supabase project and implement:
- profiles with role enum (`player`, `captain`, `admin`)
- sports, venues, teams, games, applications, rewards, notifications
- Row Level Security policies on every table
- Supabase Auth and Storage
- server-side admin role verification (do not rely on hidden links)
- moderation and audit log

Set secrets in Render Environment, never commit `.env`:
`NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` (server only).

## Venue data
`data/venues.seed.json` is an initial seed compiled from public directories and listings. It is not guaranteed exhaustive or officially verified. Admins must verify names, sport availability, addresses and contacts before making a venue selectable in live game creation. Add a venue suggestion workflow and moderation queue.

## Version updates
Deploy updates to the same Render service/repository. The public hostname remains the same. Use backward-compatible database migrations and avoid creating a new Render service for each release.

## Admin security
`/admin` is intentionally not linked from the public navigation. This is only concealment in the starter UI; production admin access must be authenticated and authorized on the server with database RLS.
