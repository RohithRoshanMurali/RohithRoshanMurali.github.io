# Rohith Roshan Murali

Why does an environmental model work well in one place and struggle in another?

My academic website explores this question through hydrology and Earth observation.
[HydroShift-US](src/content/studies/hydroshift-us.md) compares two rainfall
datasets for next-day streamflow prediction in catchments held out of model
development. [FloodShift](src/content/studies/floodshift.md) is an ongoing study
of satellite flood mapping across events.

The site also covers my wastewater analysis, publications, research background
and contact details. The landscape illustrations are conceptual.

## Edit the site

| Page or feature | Source |
| --- | --- |
| Home | [index.astro](src/pages/index.astro) |
| Research overview, wastewater and publications | [research/index.astro](src/pages/research/index.astro) |
| Project pages | [Markdown studies](src/content/studies/) and [project template](src/pages/research/%5Bstudy%5D.astro) |
| Project list and review DOI | [studies.ts](src/content/studies.ts) |
| About, research journey and contact | [about.astro](src/pages/about.astro) |
| Shared layout and styling | [Layouts](src/layouts/) and [CSS](src/styles/) |
| Illustrations | [Image component](src/components/Illustration.astro) and [WebP files](public/images/journal/) |

When updating a study, check its summaries on Home, Research and About too.

## Run locally

The site uses Astro 7.5.3 and static HTML. Tested with Node.js 26.15.1
and npm 11.21.3. From a fresh checkout, run these commands at the project root.

```sh
npm ci
npm run dev
```

Open the local address printed in Terminal. Press Control+C to stop the server.

## Build and preview

```sh
npm run build
npm run preview
```

The build generates five pages and their assets in `dist/`. Rebuild after
editing the source to refresh the preview. These commands run locally.

## Before publishing

Check all five routes, navigation, contact details and the publication link.
Review dependency advisories with `npm audit`. Keep credentials, private notes
and unpublished data outside the repository. Astro copies everything in
`public/` into the build, including files no page links to.
