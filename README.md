# Ghion Hotel — Website

A Next.js website for Ghion Hotel, Addis Ababa — a former imperial residence
(commissioned by Emperor Haile Selassie I for Prince Sahle Selassie) that
opened to guests as a hotel in 1951.

## Stack

- Next.js 15 (App Router) · React 19 · TypeScript
- Tailwind CSS v4
- Framer Motion
- Vercel-ready deployment
- Optional "Archivist" AI chat widget (`OPENAI_API_KEY`)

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
2. Import the repository into Vercel — it's auto-detected as Next.js.
3. Optional: add `OPENAI_API_KEY` under Project Settings → Environment
   Variables to enable the Archivist chat widget. The site works fully
   without it.
4. Deploy.

## Content & photography status

- All historical copy is independently fact-checked. Verified: the 1951
  founding date, the Jubilee Palace connection, the African Jazz Village
  history (launched 2013, renovated by BGI Ethiopia and reopened 2021).
  Deliberately avoided: an 1948 founding date, a direct claim that the OAU
  was founded at Ghion (it was founded in Addis Ababa, but at Africa Hall),
  and an unverifiable "first Olympic pool" claim.
- Real Ghion Hotel photography is wired in throughout (`src/assets/`,
  registered in `src/lib/photos.ts`), sourced from a third-party hotel
  listing plus one archival photo. Largest is ~680px wide — real, but not
  HD, and not confirmed cleared for public/commercial redistribution.
  Treat as development placeholders until the hotel supplies real,
  rights-cleared, higher-resolution photography. See
  `Ghion_Hotel_Photography_Brief.docx` (if included) for a full shot list.
- Room photos on the booking page (`/booking`) intentionally show a
  labeled "Sample Layout — Photo Pending" placeholder rather than any
  photo, since no real photo exists yet for each specific room category
  and guests shouldn't be shown a photo of a room that isn't the one
  they're booking.
- **Known open item:** room pricing in `src/lib/rooms.ts` (`from: 95–185`)
  and referenced in the Archivist's system prompt
  (`src/app/api/archivist/route.ts`) is illustrative, not confirmed by the
  hotel. Replace with real rates, or switch the UI to "Contact for rates,"
  before this goes live.

## Project structure

```
src/
  app/            Next.js App Router pages (one folder per route)
  components/     Shared UI components
    signature/    Larger interactive/narrative components
    sixsenses/    Homepage section components
    ui/           shadcn/ui primitives
  lib/            Data (rooms, photos) and utilities
  assets/         Real + placeholder photography
```

## Git

This repository is already initialized with an initial commit. To push it:

```bash
git remote add origin YOUR_GITHUB_REPOSITORY_URL
git branch -M main
git push -u origin main
```
