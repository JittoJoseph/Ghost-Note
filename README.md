<div align="center">

<img src="ghostnote-web/app/icon.svg" width="72" height="72" alt="GhostNote logo" />

# GhostNote

**Single-use, password-protected links for anonymous messages.**

Senders don't need an account, messages are encrypted at rest, and you can run it from the web or Telegram.

[Live demo](https://ghostnote.labwork.workers.dev) · [Telegram bot](https://t.me/Ghostnote_messenger_bot) · [API docs](./api/API.md)

[![License: MIT](https://img.shields.io/badge/license-MIT-E07A5F.svg)](./LICENSE)
[![Cloudflare Workers](https://img.shields.io/badge/runs%20on-Cloudflare%20Workers-F38020?logo=cloudflare&logoColor=white)](https://workers.cloudflare.com)
[![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=nextdotjs)](./ghostnote-web)
[![Hono](https://img.shields.io/badge/Hono-API-E36002?logo=hono&logoColor=white)](./api)

<img src="docs/screenshot.png" alt="GhostNote landing page" width="820" />

</div>

## How it works

1. **Create a link.** Generate one from the dashboard, or send `/link` to the Telegram bot, and give it a password.
2. **Share it.** Send the link and password to whoever you want to hear from.
3. **Get one reply.** The first message is accepted, then the link is permanently invalid. You read it in the dashboard or get it in Telegram.

## Features

- **Single-use links.** Each link accepts exactly one message. Claiming the link is an atomic update, so two concurrent submissions can't both get through.
- **Password-gated.** Senders need the link password. Passwords are stored as bcrypt hashes.
- **Encrypted at rest.** Messages are encrypted with AES-GCM (Web Crypto API) before they are written to D1, and decrypted only when the owner reads them.
- **No sender identity.** Senders never sign up, and submissions store no IP address or identifier.
- **Telegram bot.** Create links and get notified when a link is opened or answered, without opening the web app.
- **Edge native.** Three small Cloudflare Workers, no servers or containers in production.

## Architecture

GhostNote is a monorepo of three independent Workers that talk to each other over [Service Bindings](https://developers.cloudflare.com/workers/runtime-apis/bindings/service-bindings/), so internal traffic never goes over the public internet and the bot never touches the database.

| Workspace | What it does | Stack |
| --- | --- | --- |
| [`api/`](./api) | REST API, auth, encryption, database access | Hono, Drizzle ORM, D1 |
| [`ghostnote-web/`](./ghostnote-web) | Landing page, dashboard, public submission page | Next.js 16, OpenNext, Tailwind CSS 4 |
| [`telegram-bot/`](./telegram-bot) | Stateless Telegram webhook handler | Hono, Workers KV |

![GhostNote architecture](./docs/architecture-diagram.svg)

## Security model

| Concern | How it's handled |
| --- | --- |
| Message storage | AES-256-GCM encryption at rest, keyed from a Worker secret (random IV per message) |
| Link access | bcrypt-hashed link passwords, single-use enforcement in the database |
| Dashboard auth | JWT sessions signed with a Worker secret |
| Service-to-service | Service Bindings plus a pre-shared internal secret |

Found a vulnerability? See [SECURITY.md](./SECURITY.md).

## Run it locally

Requirements: Node.js 20+, pnpm, and [Wrangler](https://developers.cloudflare.com/workers/wrangler/).

```bash
git clone https://github.com/JittoJoseph/Ghost-Note.git
cd Ghost-Note

# API (http://localhost:8787)
cd api
pnpm install
cp .dev.vars.example .dev.vars   # then fill in the secrets
pnpm db:migrate
pnpm dev

# Web app (http://localhost:3000), in a second terminal
cd ghostnote-web
pnpm install
echo "NEXT_PUBLIC_API_URL=http://localhost:8787" > .env.local
pnpm dev
```

The Telegram bot is optional locally. See [`telegram-bot/README.md`](./telegram-bot/README.md) for webhook setup with a tunnel.

Prefer containers? `docker compose up` starts all three services for local development. Production stays Cloudflare-native.

## Deploy

Each workspace deploys on its own:

```bash
# 1. Set secrets (repeat per workspace, see each README for the list)
npx wrangler secret put JWT_SECRET

# 2. Apply database migrations
cd api && npx wrangler d1 migrations apply ghostnote-db --remote

# 3. Deploy
pnpm run deploy
```

## Documentation

- [REST API reference](./api/API.md)
- [API worker](./api/README.md)
- [Web app](./ghostnote-web/README.md)
- [Telegram bot](./telegram-bot/README.md)
- [Original requirements](./docs/requirements.md)

## Contributing

Issues and pull requests are welcome. For larger changes, open an issue first so we can talk through the approach.

## License

[MIT](./LICENSE) © [Jitto Joseph](https://jittojoseph.xyz)
