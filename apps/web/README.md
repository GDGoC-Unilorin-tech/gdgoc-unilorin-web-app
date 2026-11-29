# GDGoC University of Ilorin web

The web app uses Next.js App Router, React, TypeScript, and Tailwind CSS.

## Development

From the repository root, install the workspace dependencies and run:

```sh
pnpm install
pnpm --filter web dev
```

The home page currently contains the responsive navigation bar and photo-marquee
hero. Their default copy and links are in `src/data/nav.ts` and
`src/data/hero.ts`; hero photos are served from `public/images/hero/`.

## Checks

```sh
pnpm --filter web lint
pnpm --filter web typecheck
pnpm --filter web test
pnpm --filter web build
```
