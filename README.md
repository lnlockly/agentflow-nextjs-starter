# AgentFlow Next.js Starter

Clean Next.js 14 (App Router) + Tailwind CSS starter. **Zero external-service
dependencies** — no Clerk, no auth, no database. `/` returns HTTP 200 out of
the box with nothing more than:

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

This is the generic fallback that AgentFlow clones for any landing / Next.js
brief that has no better template match. The previous fallback
(`steven-tey/precedent`) wired Clerk auth into the root layout and middleware,
so `/` returned HTTP 500 without `CLERK_*` env keys and never promoted to a
running preview.

## What the coder fills

`app/page.tsx` carries SLOT anchors the coder replaces from the brief:

| Anchor | Meaning |
|---|---|
| `data-slot="title"` / `{{SLOT:brief.title}}` | hero headline |
| `data-slot="subtitle"` / `{{SLOT:brief.subtitle}}` | value proposition |
| `data-slot="cta"` / `{{SLOT:brief.cta}}` | primary CTA label |
| `data-slot="features"` / `{{SLOT:brief.feature_N_*}}` | feature cards |

`app/layout.tsx` carries `SLOT:brief.title` / `SLOT:brief.description` for
`<title>` and meta description.

## Runtime

`Procfile` builds and serves on `$PORT` (default 3000):

```
web: pnpm install --prod=false && pnpm build && pnpm start -p ${PORT:-3000}
```

## Stack

- Next.js 14.2 (App Router)
- React 18
- Tailwind CSS 3.4
- TypeScript 5.5
