# Dancheong Decoded

A mobile-friendly React + Vite storybook web app teaching international exchange students in Korea about the wood-preserving science, natural mineral pigments, five-color symbolism, architectural history, and English expressions behind traditional Korean Dancheong paintwork.

## Deploying to Vercel

This project is pre-configured for Vercel with `vercel.json`:

1. Push this repository to GitHub, GitLab, or Bitbucket.
2. Import the repository in [Vercel](https://vercel.com/new).
3. Keep the detected defaults:
   - **Framework Preset:** Vite
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Click **Deploy** (no environment variables are required).

### Serverless Functions (`/api`)

The app runs entirely in the React frontend (`src/`) and does not require a dedicated Express server. A starter Vercel serverless endpoint is included at `api/health.ts` (`GET /api/health`), and `vercel.json` preserves all `/api/*` routes while rewriting frontend routes to `index.html`.

## Local Development

```bash
npm install
npm run dev
npm run test
npm run build
```
