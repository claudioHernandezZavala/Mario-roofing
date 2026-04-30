# Mario Roofing

Vite + React site configured for GitHub Pages deployment.

## Commands

- `npm run dev` starts the local dev server.
- `npm run build` creates the production build in `dist/`.
- `npm run build:pages` runs the same GitHub Pages-safe production build.
- `npm run predeploy` builds the site before publishing.
- `npm run deploy` publishes `dist/` to the `gh-pages` branch.
- `npm run preview` previews the production build locally.
- `npm run preview:pages` previews the build on your network.
- `npm run check` runs linting and a production build together.

## GitHub Pages

- Repository: `https://github.com/claudioHernandezZavala/Mario-roofing`
- Expected Pages URL: `https://claudiohernandezzavala.github.io/Mario-roofing/`
- The Vite `base` path is set automatically for build output.
- Runtime media is served from `public/` using `import.meta.env.BASE_URL` so image and video URLs stay correct under the repository subpath.
- Deployment is handled by `.github/workflows/deploy.yml` on pushes to `main`.
- Manual deployment is also available with `npm run deploy`.

## Publishing

1. Push your changes to `main`.
2. In GitHub repository settings, make sure Pages is set to `GitHub Actions`.
3. After the workflow finishes, the site should be live at the Pages URL above.
