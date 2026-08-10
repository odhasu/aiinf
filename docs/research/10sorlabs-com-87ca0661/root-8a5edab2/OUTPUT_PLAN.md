# Clone Output Plan

- Source URL: `https://10sorlabs.com/`
- Normalized origin: `https://10sorlabs.com`
- Normalized pathname: `/`
- App root: `.`
- Site key: `10sorlabs-com-87ca0661`
- Page key: `root-8a5edab2`
- Destination route: `/` via `src/app/page.tsx`
- Artifact root: `docs/research/10sorlabs-com-87ca0661/root-8a5edab2/`
- Screenshot root: `docs/design-references/10sorlabs-com-87ca0661/root-8a5edab2/`
- Component root: `src/components/sites/10sorlabs-com-87ca0661/root-8a5edab2/`
- Shared component root: `src/components/sites/10sorlabs-com-87ca0661/shared/`
- Asset root: `public/sites/10sorlabs-com-87ca0661/root-8a5edab2/`
- Shared asset root: `public/sites/10sorlabs-com-87ca0661/shared/`
- Asset downloader: `scripts/download-assets-10sorlabs-com-87ca0661-root-8a5edab2.mjs`

## Route safety

`src/app/page.tsx` is the untouched template placeholder that explicitly instructs users to run `/clone-website`; replacing it is permitted by the clone workflow. No other routes, site component namespaces, research namespaces, design-reference namespaces, or site asset namespaces exist.

## Shared foundation changes

- Preserve the existing Tailwind and shadcn token foundation in `src/app/globals.css`; add the target design as a page-scoped `.ten-sor-labs-page` theme.
- Update root metadata and fonts only after live extraction confirms the original site's values.
- Add site-scoped icons, types, font files, SEO assets, and page assets under the namespaces above.

## Collision audit

All planned output paths are currently unique. The only route replacement is the approved untouched root scaffold.
