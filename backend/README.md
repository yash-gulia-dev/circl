# Circl API

Express + Prisma + PostgreSQL backend for Circl. Every route mirrors a
service function already called from the frontend (`src/services/*.js`
in the frontend project), so wiring the two together is just pointing
`VITE_API_BASE_URL` at this server and swapping `mockResolve(...)` for
`apiClient.get(...)` in each service file.

## Setup

1. **Install a Postgres database.** Easiest local option is Docker:
   ```bash
   docker run --name circl-db -e POSTGRES_PASSWORD=circl -e POSTGRES_USER=circl \
     -e POSTGRES_DB=circl -p 5432:5432 -d postgres:16
   ```
   Or use a hosted instance (Railway, Supabase, Neon, RDS).

2. **Install dependencies & configure env:**
   ```bash
   npm install
   cp .env.example .env   # then edit DATABASE_URL / JWT_SECRET
   ```

3. **Run migrations and seed demo data:**
   ```bash
   npm run prisma:migrate   # creates tables from prisma/schema.prisma
   npm run seed             # creates a demo user + circles + friends + activity
   ```
   Demo login after seeding: `anya@circl.dev` / `password123`

4. **Start the server:**
   ```bash
   npm run dev     # nodemon, auto-restarts
   npm start       # plain node, for production
   ```
   Server runs on `http://localhost:4000` by default.

> Note: this project was scaffolded in a sandboxed environment without
> outbound access to `binaries.prisma.sh`, so `prisma generate` /
> `migrate` could not be executed here to verify end-to-end. The schema,
> routes, and controllers were written and syntax-checked, but you
> should run step 3 yourself and watch for any Prisma version-specific
> quirks (this was built against `prisma@7.x`).

## Folder structure

```
prisma/
  schema.prisma      All models: User, Circle, CircleMembership,
                      FriendRequest, Friendship, Memory, Event,
                      CheckIn, Message, Activity, Notification,
                      ImportantDate
  seed.js             Populates demo data matching the frontend fixtures

src/
  server.js           Entry point
  app.js              Express app, middleware, route mounting
  lib/
    prisma.js          Shared PrismaClient instance
    jwt.js             sign/verify helpers
  middleware/
    auth.js             requireAuth — verifies JWT, sets req.userId
    validate.js          zod request-body validation
    errorHandler.js      Central error -> JSON response mapping
    asyncHandler.js       try/catch wrapper for async route handlers
  services/            Business logic shared across controllers
    streak.service.js     Check-in / circle streak calculation
    activity.service.js   Writes to the Activity feed
    notification.service.js
    events.service.js     Aggregates circle events + recurring birthdays
  controllers/         One file per resource (auth, profile, circles,
                        friends, events, notifications, dashboard,
                        memories, chat, checkins)
  routes/              Thin route -> controller wiring, one file per
                        resource; memories/chat are nested under
                        /circles/:circleId
  validators/          zod schemas per resource
  utils/               ApiError, assertCircleMember, presence
```

## API overview

| Method | Path | Auth | Notes |
|---|---|---|---|
| POST | /auth/signup | — | |
| POST | /auth/login | — | |
| GET  | /auth/me | ✓ | |
| GET  | /profile | ✓ | includes circle/memory/friend counts |
| PATCH| /profile | ✓ | |
| GET/POST/DELETE | /profile/important-dates | ✓ | feeds Calendar automatically |
| GET  | /circles | ✓ | circles the user belongs to |
| POST | /circles | ✓ | |
| GET  | /circles/:id | ✓ | full circle-page detail |
| POST | /circles/:id/members | ✓ | invite a friend in |
| GET/POST | /circles/:id/memories | ✓ | |
| GET/POST | /circles/:id/messages | ✓ | chat |
| GET  | /friends | ✓ | includes online/away/offline |
| GET  | /friends/search?q= | ✓ | |
| GET  | /friends/requests | ✓ | incoming, pending |
| POST | /friends/requests | ✓ | send |
| PATCH| /friends/requests/:id/accept /decline | ✓ | |
| DELETE | /friends/:id | ✓ | |
| GET  | /events/upcoming?days=7 | ✓ | circle events + recurring birthdays/anniversaries |
| POST | /events | ✓ | |
| GET  | /notifications | ✓ | |
| PATCH| /notifications/:id/read, /read-all | ✓ | |
| GET  | /dashboard/stats | ✓ | matches the 4 dashboard stat cards |
| GET  | /dashboard/activity?limit= | ✓ | |
| POST | /checkins | ✓ | one per calendar day |
| GET  | /checkins/today | ✓ | |

## Design notes worth knowing

- **Streaks are computed, not stored.** `services/streak.service.js`
  counts consecutive calendar days (UTC) ending today from check-ins /
  memories / messages. Flagged as a v1 simplification — no per-user
  timezones yet.
- **Presence (online/away/offline)** is derived from `User.lastActiveAt`,
  which `requireAuth` bumps on every authenticated request. It's not
  real-time (no websockets yet) — good enough for a friend list, worth
  revisiting once chat needs live presence anyway.
- **Upcoming events** merges three sources into one shape: circle
  `Event` rows, friends' recurring birthdays (from `User.birthday`),
  and the user's own anniversary/important dates — exactly what the
  brief asked for ("these personal dates will later be used
  automatically by the Calendar").
- **Activity feed** writes go through `logActivity()` so every action
  that should appear in "Recent Activity" has one consistent path.
