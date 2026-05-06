# Hashcode Cyber Arena

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/eurinhashworks/hashcode-cyber-arena)

A production-ready full-stack chat application built on Cloudflare Workers. This project demonstrates a scalable, real-time chat system using Durable Objects for entity storage (users, chat boards, messages), paired with a modern React frontend featuring shadcn/ui components.

## Features

- **Serverless Backend**: Hono-based API with Durable Objects for multi-tenant entity storage (users, chats, messages).
- **Real-time Chat**: Persistent chat boards with message history and sending capabilities.
- **Type-Safe**: Shared TypeScript types between frontend and worker; full type safety with TanStack Query.
- **Modern UI**: Responsive design with Tailwind CSS, shadcn/ui, dark mode, animations, and theme toggle.
- **Pagination & CRUD**: List, create, update, delete users/chats with indexed listing and cursors.
- **Error Handling**: Comprehensive error boundaries, client error reporting, and API responses.
- **Production-Ready**: Optimized builds, CORS, logging, health checks, and Cloudflare deployment.

## Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide icons, TanStack Query, React Router, Sonner (toasts), Framer Motion.
- **Backend**: Cloudflare Workers, Hono, Durable Objects (SQLite-backed), custom entity/indexing system.
- **Tools**: Bun (package manager), Wrangler (CLI), ESLint, TypeScript strict mode.

## Quick Start

1. **Prerequisites**:
   - [Bun](https://bun.sh) installed.
   - [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/installation/) installed and logged in (`wrangler login`).

2. **Clone & Install**:
   ```bash
   git clone <repository-url>
   cd hashcode-cyber-arena-_pbyoobsjtk6bphtcc5zw
   bun install
   ```

3. **Run Locally**:
   ```bash
   bun dev
   ```
   Open [http://localhost:3000](http://localhost:3000) (or `$PORT`).

## Local Development

- **Development Server**: `bun dev` (Vite dev server with Workers proxy).
- **Type Generation**: `bun run cf-typegen` (generates `worker-env.d.ts` from `wrangler.jsonc`).
- **Linting**: `bun run lint`.
- **Build**: `bun run build` (produces `dist/` for deployment).
- **Preview**: `bun run preview`.

**API Endpoints** (proxied to `/api/*`):
- `GET /api/users` - List users (paginated).
- `POST /api/users` - Create user `{ name: string }`.
- `GET /api/chats` - List chats.
- `POST /api/chats` - Create chat `{ title: string }`.
- `GET /api/chats/:chatId/messages` - Get messages.
- `POST /api/chats/:chatId/messages` - Send `{ userId: string, text: string }`.
- `DELETE /api/users/:id`, `DELETE /api/chats/:id`.

Example with `curl`:
```bash
bunx -y curl -X POST http://localhost:3000/api/users -H "Content-Type: application/json" -d '{"name": "Alice"}'
```

**Frontend Integration**: Uses `api-client.ts` wrapper with TanStack Query for data fetching/mutations.

**Customization**:
- Add routes in `worker/user-routes.ts`.
- Extend entities in `worker/entities.ts`.
- Build UI in `src/pages/` and `src/components/`.

## Deployment

Deploy to Cloudflare Workers in one command:

```bash
bun run deploy
```

Or manually:
```bash
bun run build
wrangler deploy
```

This uploads the built assets (`dist/`) and worker (`worker/`), configures SPA routing, and binds the `GlobalDurableObject`.

**Custom Domain**: Update `wrangler.jsonc` and run `wrangler deploy`.

**Environment Variables**: Set via Wrangler dashboard or `wrangler.toml`.

[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/eurinhashworks/hashcode-cyber-arena)

## Architecture Overview

- **Frontend**: Vite + React app served as static assets.
- **Worker**: Handles `/api/*` routes, Durable Objects for storage/indexing.
- **Storage**: Single `GlobalDurableObject` class with SQLite for all entities.
- **Entities**: `IndexedEntity` base class for users/chats with automatic indexing/pagination.

## Contributing

1. Fork and clone.
2. `bun install`.
3. Make changes, test with `bun dev`.
4. Lint: `bun run lint`.
5. Submit PR.

## License

MIT. See [LICENSE](LICENSE) for details.