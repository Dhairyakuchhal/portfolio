# Dhairya Kuchhal — Portfolio

Academic portfolio site (Vansh-style layout). Home, `/papers`, and `/projects`.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy (GitHub + Vercel)

**One-time setup** — log in to GitHub and Vercel:

```bash
gh auth login          # browser device flow
npx vercel login       # browser or token
```

**Publish:**

```bash
chmod +x scripts/deploy.sh
./scripts/deploy.sh
```

Or manually:

```bash
gh repo create Dhairyakuchhal/portfolio --public --source=. --remote=origin --push
npx vercel --prod --yes
```

Then import `Dhairyakuchhal/portfolio` at [vercel.com/new](https://vercel.com/new) if you prefer the dashboard.

## Content

- [`src/data/content.ts`](src/data/content.ts) — bio, news, experience, projects
- [`src/data/papers.ts`](src/data/papers.ts) — detailed paper write-ups
