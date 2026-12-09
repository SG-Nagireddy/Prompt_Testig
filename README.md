# Prompt Testing Playground

This project demonstrates prompt versioning, evaluation, and QA automation for LLM prompts.

Run locally (Windows)

1. Install dependencies

```powershell
npm install
```

2. Copy `.env.example` to `.env` (optional)

```powershell
copy .env.example .env
```

3. Initialize datastore

```powershell
npm run prepare-db
```

4. Start dev server (auto-fallback tries ports 4001..4010)

```powershell
npm run dev
```

Diagnostics

If you see errors running Playwright or Node commands, run:

```powershell
npm run env:check
npm run playwright:install
npm run test:playwright
```

If `npm run env:check` prints nothing, Node/NPM are not on PATH — install Node.js from https://nodejs.org and restart your shell.

5. Open the app in your browser at the URL printed in console (e.g. http://localhost:4001).

Run Playwright tests

```powershell
npx playwright install
npx playwright test
```
