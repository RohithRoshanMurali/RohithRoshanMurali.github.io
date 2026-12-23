# Rohith Roshan Murali

Personal academic website for research in AI for Earth and Environmental Systems.

The site currently contains a temporary verification page. The planned publishing
address is https://rohithroshanmurali.github.io/. Deployment is not configured.

## Local development

The project uses Astro 7.5.3 with static output and npm. Research entries will
use Markdown, with custom CSS and small JavaScript modules where needed.

Tested with Node.js 26.15.1 and npm 11.21.3. From the repository root, run
`npm ci` on a fresh checkout to install the versions in `package-lock.json`.
For an existing installation, start the development server with:

```sh
npm run dev
```

Open the local URL printed in Terminal. Press Control+C to stop the server.

## Build and preview

```sh
npm run build
npm run preview
```

The build writes static files to `dist/`. Preview serves that build locally.
Rebuild after editing the source to refresh the preview.

## Project structure

| Path | Purpose |
| --- | --- |
| `src/pages/` | Website routes, currently only the verification page |
| `src/components/` and `src/layouts/` | Reusable elements and page layouts |
| `src/content/research/` | Future Markdown research entries |
| `src/assets/illustrations/` | Artwork imported by the site |
| `src/assets/research/` | Approved scientific figures |
| `src/assets/profile/` | Profile images |
| `src/styles/` | Custom CSS |
| `public/documents/` and `public/images/` | Public files served unchanged |
| `docs/` | Public project documentation |
| `.github/workflows/` | Future automation |

Git omits empty folders. Create them as needed on a fresh checkout.

## Publication checks

Keep private notes, unpublished research and credentials outside this repository.
Astro copies all files in `public/` into the build, even when no page links to them.
Review the outstanding dependency advisories with `npm audit` before deployment.
