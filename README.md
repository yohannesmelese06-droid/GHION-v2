# Royal Ghion Chronicles

Next.js + TypeScript + Tailwind CSS website for the Royal Ghion Chronicles / Ghion Hotel experience.

## Stack

- Next.js App Router
- React 19
- TypeScript
- Tailwind CSS v4
- Framer Motion
- Vercel-ready deployment
- Optional AI Archivist API using `OPENAI_API_KEY`

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the GitHub repository into Vercel.
3. Vercel should detect Next.js automatically.
4. If using The Archivist, add `OPENAI_API_KEY` under Vercel Project Settings → Environment Variables.
5. Deploy.

## Git

```bash
git init
git add .
git commit -m "Initial Next.js setup"
git branch -M main
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git push -u origin main
```
