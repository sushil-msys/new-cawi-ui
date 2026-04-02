# new-cawi-ui

A React + Vite UI prototype for the CAWi chat experience.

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
- starts the Vite dev server on `http://localhost:3000`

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
- installs dependencies if `node_modules` is missing
- runs `npm run build`
- checks that the Vercel CLI is installed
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

- app entrypoint is `src/main.tsx`
- routes are defined in `src/App.tsx`
- main UI is in `src/components/ChatUI.tsx`
- `/` and `/chat` currently render the same chat UI
