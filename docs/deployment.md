# Deployment

## Frontend

Deploy the Expo app with Expo Application Services on the free tier during early development.

Required environment variables:

- `EXPO_PUBLIC_SUPABASE_URL`
- `EXPO_PUBLIC_SUPABASE_ANON_KEY`
- `EXPO_PUBLIC_API_URL`

## Backend

Deploy `apps/api` to Render as a Node web service.

Build command:

```bash
npm install && npm --workspace apps/api run build
```

Start command:

```bash
npm --workspace apps/api run start
```

Required environment variables:

- `NODE_ENV=production`
- `PORT`
- `CORS_ORIGIN`
- `SUPABASE_URL`
- `SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`

## Database

Use Supabase Postgres, Auth, and Storage. Keep the service role key only in backend deployment settings.
