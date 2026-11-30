# poesia.pics

Nuxt 4 application built with Node.js 26 and configured for deployment on Coolify with Docker Compose.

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

Or build and run the production container directly with Docker:

```bash
docker build -t poesia-pics .
docker run --rm -p 3000:3000 poesia-pics
```

## Deploying with Coolify (Docker Compose)

[compose.yaml](./compose.yaml) builds the multi-stage [Dockerfile](./Dockerfile) using `node:26-alpine`, runs the bundled Nuxt server (`node .output/server/index.mjs`) on internal port `3000`, and defines the `/api/health` container healthcheck. [.dockerignore](./.dockerignore) excludes local files, build artifacts, and tests from the build context.

1. In Coolify, create a new **Application** pointing to this Git repository.
2. Set **Build Pack** to **Docker Compose**.
3. Set **Docker Compose Location** to `/compose.yaml`.
4. Under **Domains** for the `app` service, configure your domain with port `3000` (e.g. `https://poesia.pics:3000`) so Coolify's proxy routes traffic to the container's exposed port.
5. Deploy.
