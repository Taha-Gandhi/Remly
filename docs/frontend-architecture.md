# Frontend Architecture

The mobile app is an Expo React Native TypeScript app designed around a map-first home screen.

## App Layers

- `src/navigation` - authenticated and unauthenticated navigation trees.
- `src/features` - product features grouped by domain.
- `src/components` - reusable UI components.
- `src/lib` - Supabase, API client, permissions, location utilities, and constants.
- `src/store` - Redux Toolkit store and slices.
- `src/theme` - color tokens, spacing, typography, and mode support.

## Primary Screens

- Map Home
- Memory Feed
- Create Memory
- Location Detail
- Explore
- Notifications
- Profile
- Time Capsules
- Ghost Mode
- Emotional Map

## Phase 1 UX

Users can sign up, log in, use guest mode, view the map shell, browse memory/location placeholders, and start the create-memory flow.
