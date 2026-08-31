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

This is a Next.js web service (not a static export). `render.yaml` is in the repo root.

1. Open [Render → New Blueprint](https://dashboard.render.com/blueprint/new).
2. Connect GitHub and select `imagineversestudioai-web/MacroVoid`.
3. Apply the blueprint. Render builds with `npm ci && npm run build` and starts with `npm start`.

Or create a **Web Service** by hand:

| Setting | Value |
| --- | --- |
| Runtime | Node |
| Branch | `main` |
| Build command | `npm ci && npm run build` |
| Start command | `npm start` |
| Plan | Free (spins down when idle) |

No secrets are required for the current demo. Render sets `PORT`; Next.js binds to it automatically.
