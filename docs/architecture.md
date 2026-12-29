# Architecture

Mpanzi Agrico uses the Next.js App Router. Start in [the route map](routes.md)
to find a URL, then open its folder under `src/app`. Imports beginning
with `@/` resolve from `src/`. Keep TypeScript strict.

## Adding a feature

1. Put the page in its route group. Keep URL parameters, metadata and page composition here. The root layout owns the document and global CSS. Public layout elements stay in `(website)`. Staff access and the dashboard each have a separate group.
2. Find the business area in `src/features`. Keep its components, sections, local types, hooks, animations and constants together. Add folders only when needed. Remove a directory's `.gitkeep` when it gains content.
3. Put reads in `queries`, business rules and workflows in `services`, validation in `schemas` and internal form mutations in `actions`. Validate untrusted input on the server. An external HTTP consumer may need a thin handler under `src/app/api`. Choose one entry point per use case.
4. Import a focused function directly from the owning feature. Avoid circular imports and broad re-export files. For example, careers owns vacancy lookups. The application form and staff review screen both use the applications feature. The dashboard composes those features without copying their rules.

## Server and browser

Pages and layouts are Server Components by default. Read through a feature
query directly on the server without calling the app's own API. Add
`"use client"` at the smallest interactive boundary for state, effects,
event handlers or browser APIs. Pass only the fields the browser needs.

Keep database, auth, email, storage and privileged security adapters in
their respective `src/lib` directories. Mark future server-only modules
with `import "server-only"` and keep credentials out of browser imports
and public environment variables. Check permissions at every protected
read and write, including actions and HTTP handlers. Layouts alone cannot
protect data. Reserve `lib/utils` for general helpers.

## Shared code

| Location | Responsibility |
| --- | --- |
| `components/ui` | Accessible primitives such as inputs and dialogs |
| `components/shared` | Compositions reused across features |
| `components/layouts/website` | Public navigation, language selection and footer |
| `components/layouts/dashboard` | Staff sidebar and header |
| `components/animations`, `components/providers` | Reusable motion behavior and narrowly scoped React context |
| `config`, `constants` | Configurable settings and fixed shared values respectively. Define each value once. |
| `hooks`, `types` | Hooks and types used by multiple features |
| `styles` | Global Tailwind entry and future shared styles |
| `i18n`, `messages` | Future localization setup and English and Kiswahili dictionaries. Locale URLs remain undecided. |

Paths in this table are relative to `src/`. Use kebab-case for ordinary
directories, PascalCase for React components and camelCase for functions
and variables. Keep Next.js special filenames and routing syntax intact.
Prefer semantic elements, keyboard support and small client bundles.

## Repository directories

- `public` serves assets directly. Keep branding, images, video, icons and fonts here. Applicant documents and sensitive uploads belong in protected storage with access checks.
- `prisma` reserves space for future PostgreSQL schema work.
- `tests/unit` covers isolated rules, `tests/integration` covers interactions between modules or services and `tests/e2e` covers complete browser journeys. Use isolated test data.
- `docs` holds this guide, the route map and [development phases](development-phases.md).

## Phase 01 file tree

Generated output, installed packages, Git internals and empty-directory markers are omitted.

```text
mpanzi_portfolio/
|-- docs/
|   |-- architecture.md
|   |-- development-phases.md
|   \-- routes.md
|-- prisma/
|-- public/
|   |-- branding/
|   |-- fonts/
|   |-- icons/
|   |-- images/
|   |   |-- about/
|   |   |-- agriculture/
|   |   |-- careers/
|   |   |-- contact/
|   |   |-- gallery/
|   |   |-- home/
|   |   |-- insights/
|   |   |-- livestock/
|   |   \-- team/
|   \-- videos/
|       |-- agriculture/
|       \-- hero/
|-- src/
|   |-- app/
|   |   |-- (auth)/
|   |   |   \-- admin/
|   |   |       |-- forgot-password/
|   |   |       |-- login/
|   |   |       \-- reset-password/
|   |   |-- (dashboard)/
|   |   |   \-- admin/
|   |   |       |-- activities/
|   |   |       |-- applications/
|   |   |       |-- careers/
|   |   |       |-- enquiries/
|   |   |       |-- insights/
|   |   |       |-- media/
|   |   |       |-- newsletters/
|   |   |       |-- settings/
|   |   |       |-- subscribers/
|   |   |       |-- team/
|   |   |       \-- users/
|   |   |-- (website)/
|   |   |   |-- about/
|   |   |   |-- activities/
|   |   |   |   \-- [slug]/
|   |   |   |-- careers/
|   |   |   |   \-- [slug]/
|   |   |   |       \-- apply/
|   |   |   |-- contact/
|   |   |   |-- gallery/
|   |   |   |-- insights/
|   |   |   |   \-- [slug]/
|   |   |   |-- newsletter/
|   |   |   |   |-- confirm/
|   |   |   |   \-- unsubscribe/
|   |   |   |-- privacy-policy/
|   |   |   |-- terms/
|   |   |   |-- layout.tsx
|   |   |   \-- page.tsx
|   |   |-- api/
|   |   |   |-- applications/
|   |   |   |-- auth/
|   |   |   |-- careers/
|   |   |   |-- contact/
|   |   |   |-- newsletter/
|   |   |   \-- webhooks/
|   |   \-- layout.tsx
|   |-- components/
|   |   |-- animations/
|   |   |-- layouts/
|   |   |   |-- dashboard/
|   |   |   \-- website/
|   |   |-- providers/
|   |   |-- shared/
|   |   \-- ui/
|   |-- config/
|   |-- constants/
|   |-- features/
|   |   |-- about/
|   |   |   \-- sections/
|   |   |-- activities/
|   |   |   |-- components/
|   |   |   \-- queries/
|   |   |-- applications/
|   |   |   |-- actions/
|   |   |   |-- components/
|   |   |   |-- queries/
|   |   |   |-- schemas/
|   |   |   |-- services/
|   |   |   \-- types/
|   |   |-- authentication/
|   |   |   |-- actions/
|   |   |   |-- components/
|   |   |   \-- schemas/
|   |   |-- careers/
|   |   |   |-- components/
|   |   |   \-- queries/
|   |   |-- contact/
|   |   |   |-- actions/
|   |   |   |-- components/
|   |   |   \-- schemas/
|   |   |-- dashboard/
|   |   |   \-- components/
|   |   |-- gallery/
|   |   |   \-- components/
|   |   |-- home/
|   |   |   |-- animations/
|   |   |   |-- components/
|   |   |   \-- sections/
|   |   |-- insights/
|   |   |   |-- components/
|   |   |   \-- queries/
|   |   |-- media/
|   |   |   |-- components/
|   |   |   |-- queries/
|   |   |   \-- services/
|   |   |-- newsletter/
|   |   |   |-- actions/
|   |   |   |-- components/
|   |   |   |-- schemas/
|   |   |   |-- services/
|   |   |   \-- types/
|   |   \-- team/
|   |       |-- components/
|   |       \-- queries/
|   |-- hooks/
|   |-- i18n/
|   |-- lib/
|   |   |-- auth/
|   |   |-- database/
|   |   |-- email/
|   |   |-- security/
|   |   |-- storage/
|   |   \-- utils/
|   |-- messages/
|   |   |-- en.json
|   |   \-- sw.json
|   |-- styles/
|   |   \-- globals.css
|   \-- types/
|-- tests/
|   |-- e2e/
|   |-- integration/
|   \-- unit/
|-- .gitignore
|-- AGENTS.md
|-- eslint.config.mjs
|-- next.config.ts
|-- package-lock.json
|-- package.json
|-- README.md
\-- tsconfig.json
```
