# API Routes

## Health

- `GET /health`

## Profiles

- `GET /profiles/:username`
- `GET /profiles/me`
- `PATCH /profiles/me`

## Locations

- `GET /locations`
- `POST /locations`
- `GET /locations/:id`
- `GET /locations/:id/memories`
- `POST /locations/:id/follow`
- `DELETE /locations/:id/follow`

## Memories

- `GET /memories`
- `POST /memories`
- `GET /memories/:id`
- `PATCH /memories/:id`
- `DELETE /memories/:id`

## Comments

- `GET /memories/:memoryId/comments`
- `POST /memories/:memoryId/comments`
- `DELETE /comments/:id`

## Reactions

- `PUT /memories/:memoryId/reaction`
- `DELETE /memories/:memoryId/reaction`

## Notifications

- `GET /notifications`
- `PATCH /notifications/:id/read`

## Search

- `GET /search?q=...`

## Capsules

- `GET /capsules`
- `POST /capsules`
- `POST /capsules/:id/unlock`

## Admin

- `GET /admin/reports`
- `PATCH /admin/reports/:id`
- `PATCH /admin/users/:id/ban`
