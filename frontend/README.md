# Frontend (Vite)

## Production URL (use this in resumes / portfolios)

https://financial-goal-tracker-frontend-gamma.vercel.app

Do **not** share Vercel *deployment* URLs such as:

`https://financial-goal-tracker-frontend-<hash>.vercel.app`

Those point at a single build, can expire, and may require Vercel SSO — visitors then see `404: NOT_FOUND`.

## Vercel project settings

| Setting | Value |
|---------|--------|
| Root Directory | `frontend` |
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

SPA routing is handled by `vercel.json` rewrites (all non-asset routes → `index.html`).

## Environment variables

| Name | Value |
|------|--------|
| `VITE_API_URL` | `https://goal-tracker-latest.onrender.com` |

## Local

```bash
npm install
npm run dev
```

Optional: copy `.env.example` to `.env.local` and set `VITE_API_URL`.
