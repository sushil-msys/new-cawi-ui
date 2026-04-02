# new-cawi-ui

A Next.js 16 UI prototype for the CAWi chat experience.

## Requirements

- Node.js 20+ recommended
- npm
- Vercel CLI for deployment: `npm i -g vercel`

## Install

```bash
npm install
```

## Run Locally

Start the app with npm:

```bash
npm run dev
```

Or use the helper script:

```bash
./run.sh
```

What `run.sh` does:

- changes into the project directory
- installs dependencies if `node_modules` is missing
- starts the Next.js dev server on `http://localhost:3000`

If the script is not executable, run:

```bash
chmod +x run.sh
```

## Build

```bash
npm run build
```

## Deploy

Deploy with the helper script:

```bash
./deploy.sh
```

What `deploy.sh` does:

- changes into the project directory
- runs `npm run build`
- deploys to Vercel using `vercel --prod`

If the script is not executable, run:

```bash
chmod +x deploy.sh
```

Before deploying, make sure:

- you have installed the Vercel CLI
- you are logged in with `vercel login`
- the project is linked to the correct Vercel project

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run lint
```

## Project Notes

- App Router lives under `src/app`
- main UI is in `src/components/ChatUI.tsx`
- `/` and `/chat` currently render the same chat UI
