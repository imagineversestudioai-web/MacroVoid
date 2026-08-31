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
