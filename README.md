# MacroVoid Research

Independent macro and market thesis research. Website MVP.

**Philosophy:** We don't publish opinions. We test hypotheses.

## Stack

Next.js (App Router) · TypeScript · Tailwind CSS v4

## Run

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Routes

| Path | Purpose |
| --- | --- |
| `/` | Homepage |
| `/research` | Research archive |
| `/research/[slug]` | Long-form note + comments |
| `/theses` | Active thesis database |
| `/theses/[slug]` | Full thesis + probability history |
| `/theses/tracker` | Probability change log |
| `/theses/cemetery` | Invalidated theses |
| `/data` | Question-led charts |
| `/methodology` | Research framework |
| `/about` | Platform identity |

Demo interactions (like, save, comment, community votes) persist in `localStorage` so a later CMS/auth/database can replace them without rewriting the UI.

## Deploy on Render

This is a **Web Service** (Node), not a static site. Do not choose Static Site.

### Blueprint

1. Open [New Blueprint](https://dashboard.render.com/blueprint/new).
2. Connect GitHub → `imagineversestudioai-web/MacroVoid`.
3. Apply.

### If the blueprint screen errors

Skip Blueprint. Create **New → Web Service** from the same repo:

| Setting | Value |
| --- | --- |
| Language | Node |
| Branch | `main` |
| Build command | `npm install --include=dev && npm run build` |
| Start command | `npx next start -H 0.0.0.0` |
| Instance | Free |

Leave environment variables empty except optional `NODE_VERSION=22`. Do **not** set `NODE_ENV=production` in the dashboard — Render already sets it at runtime. Setting it at build time drops TypeScript/Tailwind and the build fails.
