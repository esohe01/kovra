# Kovra

Phase 0 provides the project setup and a plain placeholder home page. All banking features and design work remain for later phases.

## Requirements

- Node.js 24
- pnpm 12.18.0

## Run locally

```sh
pnpm install --frozen-lockfile
```

Copy `.env.example` to `.env.local` if you want to override the example URL. No external services are required.

```sh
pnpm dev
```

Open http://localhost:3000.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm format:check
```

For the browser checks, install Chromium once and run the tests:

```sh
pnpm exec playwright install chromium
pnpm test:e2e
```

## Production build

```sh
pnpm build
pnpm start
```

Pull requests run lint, typecheck, unit tests and the production build in GitHub Actions. For preview deployments, connect the GitHub repository to a Vercel project and enable Git deployments. The repository must be connected by its owner before a preview URL can be verified.
