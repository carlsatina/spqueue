# Repository Guidelines

## Project Structure & Module Organization
- `backend/`: Express API (entry `backend/index.ts`); routes/controllers/middleware in `backend/src/`.
- `backend/prisma/`: Prisma schema + DB env; OpenAPI spec lives at `backend/apis/openapi.yaml` and is served at `/api-docs`.
- `frontend/`: Vue 3 app (entry `frontend/src/main.ts`); router/views/components/composables in `frontend/src/`.
- Assets + mobile shell: `frontend/src/assets`, `frontend/public`, `frontend/android`.

## Build, Test, and Development Commands
Run commands from the relevant directory after `npm install`.
- Backend: `npm run dev` (tsx watch on `index.ts`), `npm run prod` (watch `tsc` + restart `dist/index.js` via tsx), `npm run build` (Prisma generate + `tsc`), `npm start` (run compiled server).
- Frontend: `npm run serve` (Vue dev server), `npm run build` (production build), `npm run server:json` (`json-server` from `frontend/db.json` on `:5000`).

## Coding Style & Naming Conventions
- 4-space indentation is common; match the file you edit.
- Use single quotes for TS/JS imports.
- Naming: Vue components in PascalCase (`Loading.vue`), composables/helpers in camelCase (`googleLogin.js`, `authController.ts`).

## Testing Guidelines
- No automated test setup yet (`backend`’s `npm test` is a placeholder).
- Manual checks: API via `/api-docs` or auth endpoints; UI login/register flows in the Vue app.
- If you add tests, create `tests/` or `__tests__/` and wire scripts in `package.json`.

## Commit & Pull Request Guidelines
- Commit messages are short, sentence-case, past tense (e.g., “Added frontend with login and signup page.”).
- PRs include a clear description, testing notes, issue links, and UI screenshots/recordings when applicable.

## Configuration & Secrets
- Env files: `backend/.env`, `backend/prisma/.env`, `frontend/.env`.
- Backend vars: `PORT`, `ACCESS_TOKEN_SECRET`, `API_DOC_URL` (base for Swagger server URLs).
- Prisma: `DATABASE_URL` (Postgres connection string).
- Frontend vars: `VUE_APP_BACKEND_API`, `VUE_APP_FACEBOOK_ID`, `VUE_APP_FACEBOOK_SECRET`, `VUE_APP_GOOGLE_CLIENT_ID`, `VUE_APP_GOOGLE_CLIENT_ID_ANDROID`, `VUE_APP_GOOGE_CLIENT_SECRET`.
- Only `VUE_APP_*` is exposed to the client at build time; keep secrets in backend envs and treat any DB credentials in `frontend/.env` as local-only.
