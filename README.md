# Jerry Lui — Portfolio

Personal portfolio site. Live at **https://jerryluicy.github.io/jerry-lui/**

## Stack

- React 18 + TypeScript
- Vite 5 (multi-page: home, hardware, coffee)
- Plain CSS with a risograph "desk" theme (no CSS framework)

## Commands

```bash
npm install       # install dependencies
npm run dev       # dev server → http://localhost:5173/jerry-lui/
npm run build     # production build → dist/
npm run preview   # serve the production build locally
```

Note: the app is served under the `/jerry-lui/` base path (set in `vite.config.ts`), because GitHub Pages serves it from `https://jerryluicy.github.io/jerry-lui/`.

## Deployment

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/deploy.yml`, which builds `dist/` and publishes it to GitHub Pages. No manual deploy step.

## Project layout

```
index.html        home page entry
hardware.html     hardware builds page entry
coffee.html       coffee page entry
src/
  main.tsx        home entry script
  hardware.tsx    hardware entry script
  coffee.tsx      coffee entry script
  App.tsx         home page content
  components/     PageShell, Header, Footer, BuildCard, SvgDefs, page content
  styles/         index.css (theme tokens + all styles)
public/           images and favicon (copied verbatim into dist/)
```

Each page is a small entry script that mounts a page component inside the shared `PageShell` (header + hero + footer).