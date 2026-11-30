# poesia.pics

Nuxt 4 application built with Node.js 26 and configured for deployment on Coolify with Railpack.

## Setup

Requires Node.js `26.13.1` (specified in [package.json](./package.json)).

```bash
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

Railpack detects Node.js `26.13.1` from `package.json` (`engines.node`), installs dependencies, runs `npm run build`, and starts the Nuxt server via `node .output/server/index.mjs`. [.dockerignore](./.dockerignore) excludes local files, build artifacts, and tests from the build context.

1. In Coolify, create a new **Application** pointing to this Git repository.
2. Set **Build Pack** to **Railpack**.
3. Under **Environment Variables**, set the [recommended Railpack variables](https://railpack.com/config/recommendations):
   - `RAILPACK_NODE_NPM_INSTALL=npm ci`
   - `TZ=UTC`
   - `LANG=en_US.UTF-8`
4. Under **Network**, set **Ports Exposes** to `3000` and configure your domain (e.g. `https://poesia.pics`).
5. Under **Healthcheck**, enable health checks with path `/api/health` on port `3000`.
6. Deploy.
