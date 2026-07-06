# Backend Architecture

The API uses Express as a thin application layer over Supabase. Supabase owns authentication, storage, PostgreSQL, Row Level Security, and real-time database changes. The API owns business workflows that should not live directly in the client.

## Responsibilities

- Verify JWTs issued by Supabase Auth.
- Provide route-level validation and normalized API responses.
- Coordinate multi-table workflows such as creating memories with media and location statistics.
- Keep admin, moderation, analytics, and AI workflows off the public client.

## Route Groups

- `/health` - uptime checks.
- `/auth` - session metadata and auth callback helpers.
- `/profiles` - public profile reads and own profile updates.
- `/locations` - location lookup, follow/unfollow, stats, and feeds.
- `/memories` - create, read, list, update visibility, and delete own memories.
- `/comments` - nested comments and moderation reporting.
- `/reactions` - single reaction per user per memory.
- `/notifications` - read and mark notifications.
- `/search` - locations, users, tags, and memories.
- `/capsules` - time capsule creation and unlock checks.
- `/admin` - protected admin operations.

## Security Model

The mobile app talks directly to Supabase for auth and storage uploads. Database access is protected with RLS. The API uses the Supabase service role only for trusted server workflows and never exposes that key to the client.
