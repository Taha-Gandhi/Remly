# Remly

Remly is a location-based social network where people leave memories, stories, media, emotions, and time capsules attached to real-world places.

This repository is organized as a production-minded monorepo:

- `apps/api` - Node.js, Express, TypeScript API for application-specific routes and Supabase integration.
- `apps/mobile` - Expo React Native TypeScript app.
- `supabase` - PostgreSQL schema, policies, seed data, and setup notes.
- `docs` - Architecture, API, authentication, and phase planning.

## Phase 1 Scope

- Authentication architecture with Supabase Auth.
- Database schema and Row Level Security policies.
- Map-first mobile app shell.
- Basic memory creation, memory feed, and location pages.
- Backend route structure for memories, locations, profiles, search, notifications, and capsules.

## Getting Started

1. Copy environment files:
   - `apps/api/.env.example` to `apps/api/.env`
   - `apps/mobile/.env.example` to `apps/mobile/.env`
2. Create a Supabase project and run `supabase/schema.sql`, then `supabase/storage.sql`, in the SQL editor.
3. Install dependencies with `npm install`.
4. Start the API with `npm run dev:api`.
5. Start Expo with `npm run dev:mobile`.

See [docs/supabase-setup.md](docs/supabase-setup.md), [docs/authentication-flow.md](docs/authentication-flow.md), and [docs/deployment.md](docs/deployment.md).
