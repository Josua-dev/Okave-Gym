# OKAVE FITNESS GYM — Website

[![Vercel](https://deploy-badge.vercel.app/?url=https://project-five-theta-19.vercel.app&name=Vercel)](https://project-five-theta-19.vercel.app)
[![GitHub](https://img.shields.io/badge/GitHub-Okave--Gym-181717?logo=github)](https://github.com/Josua-dev/Okave-Gym)

Official website for **OKAVE Fitness Gym** in Oshakati East, Namibia.

## Live site

- **Production:** https://project-five-theta-19.vercel.app
- **Vercel dashboard:** https://vercel.com/josua-dev-s-projects/okave-gym
- **GitHub repository:** https://github.com/Josua-dev/Okave-Gym

## Tech stack

- Vite + React + TypeScript
- Tailwind CSS
- React Router
- Framer Motion
- Supabase (enquiry form backend)

## Getting started

```bash
npm install
npm run dev
```

Create a `.env` file in the project root with your Supabase credentials:

```
VITE_SUPABASE_URL=...
VITE_SUPABASE_ANON_KEY=...
```

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the local dev server |
| `npm run build` | Production build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | TypeScript type checking |

## Deployment

This repository is connected to Vercel. Every push to `master` triggers an automatic production deployment. Other branches get preview deployments.
