# poesia.pics

Nuxt 4 application built with Node.js 26 and configured for deployment on Coolify with Railpack.

## Setup

Requires Node.js 26.

```bash
npm install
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

Railpack detects Node.js 26 from `package.json` (`engines.node`), installs dependencies, runs `npm run build`, and starts the Nuxt server via `node .output/server/index.mjs`.

1. In Coolify, create a new **Application** pointing to this Git repository.
2. Set **Build Pack** to **Railpack**.
3. Under **Network**, set **Ports Exposes** to `3000` and configure your domain (e.g. `https://poesia.pics`).
4. Under **Healthcheck**, enable health checks with path `/api/health` on port `3000`.
5. Deploy.
