# BasketMatch — Master Product & Engineering Prompt

Build BasketMatch as a real, public, production-grade sports community platform for Azerbaijan, combining the original BasketMatch basketball recruitment concept with a fully separate Padel experience.

## Product objective
Teams and captains who lack players publish open-game announcements. Individual players discover games, apply, receive decisions and build profiles. Padel users have the same workflow but a sport-specific interface and padel venue directory. The platform is public, responsive and mobile-first.

## Non-negotiable release and URL requirements
- Deploy production releases to the same Render service and same custom domain/subdomain. Do not create a new public URL for each version.
- Use GitHub connected to Render with automatic deploys from the production branch.
- Include staging/preview deployments separately, never replace the production URL.
- Use backward-compatible DB migrations, backups and rollback instructions.
- Add version/build metadata and a release changelog. Users visiting the stable URL must receive the latest deployed version; configure cache headers correctly for HTML and hashed static assets.
- Do not describe a demo, mock or static prototype as production. Clearly identify features that require external credentials or venue verification.

## Tech stack
- Next.js App Router + TypeScript, responsive PWA.
- Supabase PostgreSQL, Auth, Storage, Realtime and Row Level Security.
- Render web service connected to GitHub.
- Map integration using a legitimate provider and licensed geocoding/venue data. Never scrape or bulk-republish a provider's restricted directory.
- Azerbaijani and English localization, default Azerbaijani.
- Dark charcoal UI with vivid orange accent for Basketball; Padel gets its own refined green/teal accent and separate design language while sharing core components.
- Accessibility, SEO, server-side validation, rate limiting, error monitoring and audit logging.

## Roles and permissions
1. Player: create/manage own profile, skill level, position (basketball), preferred side/level (padel), discover games, apply/cancel application, receive notifications, view rewards and leaderboard.
2. Captain/team organizer: create and manage teams, publish games, select an existing verified venue from searchable selector/map, define date/time, required players, level, notes and optional cost split, review applications, accept/reject, mark attendance and award points.
3. Admin: separate private route and dashboard; never show admin link in normal user navigation. Protect with server-side role checks and Supabase RLS, not obscurity. Manage users, roles, sports, venues, games, reports, rewards, translations, audit logs and platform settings. Include separate Basketball and Padel management workspaces with their own configuration and statistics.

## Public application information architecture
- Landing page with sport switcher and clear Basketball / Padel entry points.
- Authentication, onboarding and profile completion.
- Basketball: explore games, game detail, create game, players, teams, arenas, applications, rewards, leaderboard, profile.
- Padel: independent home/dashboard, find matches, match detail, create match, find partners, clubs/courts, applications, ratings/level, rewards, leaderboard, profile.
- Shared notifications, account, privacy, reporting and support.
- Responsive desktop/tablet/mobile navigation.

## Basketball workflows
- Players browse by city/district, date, time, skill level, position, indoor/outdoor and distance.
- Captains create announcements and select a verified basketball arena/court from a controlled venue catalogue. The venue field must be a searchable dropdown with map preview; no free-text venue as the normal path. Allow "Suggest a missing venue" which enters admin moderation.
- Game capacity, required positions, accepted players, waitlist, cancellation policy, status and attendance.
- Team pages, roster, captain controls and player invitations.
- Points/rewards and transparent leaderboard rules.

## Padel workflows
- Separate Padel interface, navigation, color system, terminology and dedicated dashboard.
- Match formats: singles/doubles, level, gender preference only where lawful and optional, match type (friendly/training/competitive), duration, court surface/indoor-outdoor, cost split and equipment notes.
- Search partner by level, location and availability.
- Padel match creator selects only verified padel club/court from Padel directory. Searchable dropdown + map preview; no free-text venue by default.
- Applications, partner confirmation, waitlist, attendance, ratings/rewards and padel leaderboard.
- Separate Padel admin workspace for venues, courts, clubs, match moderation, levels and analytics.

## Venue directory — Azerbaijan
- Build one normalized venue schema with sport association, venue name, branch, city, district, full address, latitude/longitude, court count, indoor/outdoor, surface, accessibility, amenities, contact, website/booking URL, source URL, last_verified_at, verification_status, submitted_by and admin notes.
- Seed the catalogue with publicly discoverable candidates, but do not claim the list is exhaustive. Validate every record with venue owner, official federation, official site or reliable current directory.
- Basketball candidates to verify/include: Baku Sports Hall, Sərhədçi Sport Olympic Center, Abşeron Olympic Sports Complex, Gəncə/Göygöl Olympic Sport Complex, Lənkəran Olympic Sports Center, Quba Olympic Sport Complex, Sumqayıt Sports Hall, Şəki Olympic Sports Complex, Goychay Olympic Sport Complex, public courts such as Bibiheybət Road courts and Mərkəzi Park. Distinguish dedicated basketball courts from multipurpose halls and venues where basketball availability is not confirmed.
- Padel candidates to verify/include: Padel Center Baku (Ahmad Rajabli), Padel Center Baku (Whitestone), Padel 77, Casa Padel Baku, Sky Padel Baku, Top Padel Club Baku Sports Hall, Padel Point, Boulevard Sports Club, Aquatic Palace Padel, Sea Breeze/Nardaran and other venues confirmed by current club/federation listings.
- Do not create false records from similarly named branches. Deduplicate using provider place ID and normalized address.
- Venue admin tools: create/edit/archive, merge duplicates, set verification status, import CSV, review suggestions, update coordinates and maintain source/evidence.
- A venue is selectable in game creation only when status is `verified` and sport matches.
- Show an explicit empty state if no verified venue is available in a city; allow a venue suggestion rather than fabricating one.
- Include map/list views and city/district filters. Country coverage must be expanded systematically beyond Baku; never state "all venues" until independently verified.

## Core database entities
profiles, sports, venues, venue_courts, teams, team_members, games, game_requirements, applications, invitations, attendance, rewards, reward_transactions, notifications, reports, venue_suggestions, admin_audit_logs, feature_flags, app_releases.
Use UUID primary keys, created_at/updated_at, indexes, constraints and soft deletion where appropriate. Add RLS policies for every table and storage bucket.

## Admin security and operations
- Admin URL such as `/control-room` (configurable), not linked publicly.
- Require authenticated admin role checked on the server for every page and API action.
- Use MFA for admin accounts, audit every sensitive action, rate-limit login and write operations.
- Never put service-role key in browser or GitHub.
- Separate Basketball and Padel admin panels plus shared platform settings.
- Admin can publish/disable venues, review suggestions, remove abusive content, suspend accounts, resolve reports, configure reward rules and export permitted reports.

## UX and visual quality
- Preserve the polished, energetic, dark/orange BasketMatch identity for basketball.
- Give Padel a distinct visual identity (deep forest/teal, court-inspired accents, premium club feel) while maintaining consistent typography, spacing and usability.
- Strong empty/loading/error/success states; skeletons; optimistic UI only where safe.
- Forms have validation and clear confirmation. No dead buttons or fake success.
- Avoid hardcoded fake statistics in production. Use real database aggregates.
- Include demo seed data only in local development and label it clearly.

## Notifications and trust
- In-app notifications and optional email/push integrations with user consent.
- Report/block users, privacy controls, terms, privacy policy and community rules.
- Do not expose phone/email until user consent and an accepted match/application where policy permits.

## Acceptance criteria
- A player can register, complete profile, filter and apply to a real game.
- A captain can create a game using a verified venue, review applicants and accept players.
- Padel has an independent polished experience and can create/find matches using verified padel clubs.
- Admin pages are inaccessible to non-admin users even if they know the URL.
- Venue data is sourced, deduplicated, verifiable and editable; missing venues can be suggested.
- Mobile layout works at 360px width and desktop at 1440px.
- Tests cover auth, RLS, game creation, application transitions, venue validation and admin authorization.
- Deployment updates preserve the same public URL and do not break existing data.
- Provide README, `.env.example`, database migrations, seed scripts, deployment instructions, backup/rollback instructions and release checklist.
