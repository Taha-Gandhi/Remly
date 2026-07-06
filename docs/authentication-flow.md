# Authentication Flow

Remly uses Supabase Auth for identity and JWT sessions.

## Supported Flows

- Email signup with verification.
- Email login.
- Google OAuth.
- Password reset.
- Guest mode through anonymous Supabase auth.
- Persistent sessions on device.
- Protected navigation routes.

## Session Flow

1. The user opens the app.
2. The app initializes Supabase and restores the persisted session.
3. If a valid session exists, the app renders the authenticated navigator.
4. If no session exists, the app renders onboarding and auth screens.
5. Authenticated API requests attach the Supabase access token as `Authorization: Bearer <token>`.
6. The API validates the token before protected route handlers run.

## Profile Creation

Supabase trigger `handle_new_user` creates a profile row whenever a new auth user is created. The app then asks for username, display name, country, profile photo, and bio.
