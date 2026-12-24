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
- `src/components/`: one component per section.
- `public/work/`: screenshots taken from the live sites.

## Deploy

GitHub Pages, via `.github/workflows/deploy.yml`. In the repository: Settings, Pages, Source: GitHub Actions. Then push to `main`.
