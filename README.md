# poesia.pics

Nuxt 4 application built with Node.js 26 and configured for deployment on Coolify with Railpack.

## Setup

Requires Node.js `26.13.1` (pinned in [mise.toml](./mise.toml) and [mise.lock](./mise.lock)).

```bash
mise install
npm ci
```

## Development

Start the development server on `http://localhost:3000`:

```bash
npm run dev
```

Run tests:

```bash
npm test
```

## Production Build

Build and run the Node.js server locally:

```bash
npm run build
npm run start
```

## Deploying with Coolify (Railpack)

This repository follows the [Railpack recommendations](https://railpack.com/config/recommendations):

- **[mise.toml](./mise.toml) & [mise.lock](./mise.lock)** — pins Node.js `26.13.1` across dev, CI, and production with lockfile enforcement (`locked = true`) and OpenPGP verification (`gpg_verify = true`, `node.verify = true`).
- **[railpack.json](./railpack.json)** — uses deterministic `npm ci` for installs and explicitly sets `TZ=UTC`, `LANG=en_US.UTF-8`, and `LC_ALL=en_US.UTF-8`.
- **[.dockerignore](./.dockerignore)** — single ignore strategy keeping build artifacts, tests, git metadata, and local files out of the build context.
- **[server/api/health.get.ts](./server/api/health.get.ts)** — lightweight `GET /api/health` endpoint for zero-downtime health checks.

### Coolify setup

1. In Coolify, create a new **Application** pointing to this Git repository.
2. Set **Build Pack** to **Railpack**.
3. Under **Network**, set **Ports Exposes** to `3000` and configure your domain (e.g. `https://poesia.pics`).
4. Under **Healthcheck**, enable health checks with path `/api/health` on port `3000`.
5. Deploy.
