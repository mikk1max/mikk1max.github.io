# mikk1max.github.io

Portfolio of Maksym Shepeta. Next.js 16 (static export), TypeScript, Motion. Languages: English (default), Polish, Ukrainian. `/` picks a language from the device and redirects to `/en/`, `/pl/` or `/uk/`.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

## Where things are

- `src/content/site.ts`: facts that do not change with language (links, project list, stack, screenshots). Set `photo` to a file in `public/` to show a portrait.
- `src/content/en.ts`, `pl.ts`, `uk.ts`: all text. `pl.ts` and `uk.ts` must match the shape of `en.ts`.
- `src/components/`: one component per section of design A, plus the parts every design shares (`Viewer`, `ProjectDialog`, `ThemeToggle`, `ThemeScript`, `DesignSwitcher`).
- `src/designs/b/`, `src/designs/c/`: complete alternative designs of the same content. Each has its own root layout under `src/app/(b)` and `src/app/(c)`, its own CSS scoped to one class, and its own fonts. They live at `/en/b/` and `/en/c/` (design A is `/en/`), are not indexed, and can be compared with the switcher at the bottom of the page. `src/lib/variants.ts` lists them.
- `public/work/`: screenshots taken from the live sites.

## Parallel builds

`DIST_DIR=.dist-x npx next build` writes to its own folder instead of `out/`, so several builds can run side by side.

## Deploy

GitHub Pages, via `.github/workflows/deploy.yml`. In the repository: Settings, Pages, Source: GitHub Actions. Then push to `main`.
