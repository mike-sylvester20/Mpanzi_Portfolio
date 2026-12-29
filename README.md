# Mpanzi Agrico

Corporate website and future administrative dashboard for Mpanzi Agrico in Tanzania.
See the [Phase 02.1 corrections and verification](docs/phase-02-1.md) for Home, About and Contact.

## Local development

From the project root, run `npm ci` on a fresh checkout, then `npm run dev`.
Open [localhost:3000](http://localhost:3000). No service credentials are needed for local review.

## Checks

```sh
npm run lint
npx --no-install next typegen
npx --no-install tsc --noEmit
npm run build
```

The type generation step refreshes Next.js route definitions after moving pages.
Use `npm start` to serve a successful production build. There is no test runner yet.

## Developer guides

- [Architecture and file tree](docs/architecture.md)
- [Route map](docs/routes.md)
- [Development phases](docs/development-phases.md)
