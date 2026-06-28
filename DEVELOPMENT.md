# Bricks – Development Guide

## Prerequisites
- Node.js 20+
- Yarn 4+ (`corepack enable && corepack prepare yarn@4.3.1 --activate`)
- Docker Desktop (for Postgres + Redis)
- Expo Go app on your phone (for mobile dev)

---

## Quick Start

### 1. Start infrastructure
```bash
docker-compose up -d
```

### 2. Install all dependencies
```bash
yarn install
```

### 3. Backend setup
```bash
cd apps/backend
cp .env.example .env        # fill in secrets
yarn db:generate             # generate Prisma client
yarn db:migrate              # run migrations
yarn db:seed                 # seed demo data
yarn dev                     # starts on :5000
```

### 4. Web app
```bash
cd apps/web
cp .env.example .env.local
yarn dev                     # starts on :3000
```

### 5. Mobile app
```bash
cd apps/mobile
cp .env.example .env
yarn start                   # scan QR with Expo Go
```

---

## Project Structure

```
bricks/
├── apps/
│   ├── backend/             # Node.js/Express API
│   │   ├── prisma/          # Schema & migrations
│   │   └── src/
│   │       ├── controllers/ # Route handlers
│   │       ├── lib/         # Prisma, Redis, JWT, Logger
│   │       ├── middleware/  # Auth, validate, error
│   │       ├── routes/      # Express routers
│   │       ├── socket/      # Socket.IO server
│   │       └── validators/  # Zod schemas
│   ├── web/                 # React 19 + Vite SPA
│   │   └── src/
│   │       ├── components/  # Reusable UI
│   │       ├── layouts/     # AppLayout, AuthLayout
│   │       ├── lib/         # axios client, socket
│   │       ├── pages/       # Route pages
│   │       └── store/       # Zustand stores
│   └── mobile/              # React Native + Expo
│       ├── app/             # expo-router file routes
│       │   ├── (auth)/      # Login, Register
│       │   └── (tabs)/      # Main tab screens
│       └── src/
│           ├── lib/         # API client
│           └── store/       # Redux Toolkit
└── packages/
    └── types/               # Shared TypeScript types
```

---

## API Base URL
`http://localhost:5000/api/v1`

## Auth Flow
1. POST `/auth/register` or `/auth/login` → returns `{ user, tokens }`
2. Pass `Authorization: Bearer <accessToken>` on all protected routes
3. POST `/auth/refresh` with `refreshToken` when access token expires

## Socket Events
- Client joins: `join:project` (projectId)
- Server emits: `task:created`, `task:updated`, `task:moved`, `task:deleted`, `comment:created`

---

## Default Seed Credentials
```
Email:    admin@acme.com
Password: password123
```
