# Agent Notes

- Prettier ignore rule needs the correct path: `src/components/ui`.
- Pinia store entry must import `createPinia` from `pinia` before use.
- Auto-import globals need `auto-imports.d.ts` included in `tsconfig.app.json` to avoid name-not-found errors.
- User login should call `/api/login` (POST); avoid duplicating `/api` in the URL.
- Vite dev proxy uses `rewrite` instead of `pathRewrite` in `server.proxy` options.
- Route components should use dynamic `() => import()` for lazy loading in `src/router/index.ts`.
