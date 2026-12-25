# z08 studio

The [z08 studio homepage](https://z08studio.com/) showcases Bear Wang’s open-source software for Mac and Chrome. It also links to five weekly newsletters covering AI, Obsidian, Skills, Crypto and Hacker News.

Built with Astro, static HTML, and native CSS. Fonts and images are self-hosted. No database or client-side framework is required. Optional Google Analytics loads only after visitor consent.

## Development

Use Node.js 24 (see `.node-version`) and pnpm 11.20.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

The development server runs at <http://127.0.0.1:4321>.

```sh
pnpm check    # Check Astro and TypeScript
pnpm build    # Build the static site in dist/
pnpm preview  # Preview the production build
```

## Content and maintenance

Use English for documentation, code comments, UI copy, and contribution discussions.

| File | Purpose |
| --- | --- |
| `src/data/studio.ts` | Studio details, tools, repositories, and the newsletter schedule |
| `src/pages/index.astro` | Homepage |
| `src/pages/about.astro` | Maker's story |
| `src/pages/privacy.astro` | Analytics and privacy notice |
| `src/components/SiteHeader.astro`, `SiteFooter.astro` | Shared navigation, attribution and footer links |
| `src/components/SoftwareShowcase.astro` | Product tabs, links and keyboard navigation |
| `src/components/OrbitDial.astro` | Interactive preview using six native zOrbit renders |
| `src/components/ScreenshotViewer.astro` | Zoomable previews of the other three apps |
| `src/data/analytics.ts` | Public analytics configuration |
| `src/components/Analytics.astro`, `src/scripts/analytics.ts` | Consent controls and analytics loading |
| `src/styles/global.css` | Shared typography, colors, and page layout |
| `src/styles/directory.css` | Product showcase, image viewer and weekday newsletter layout |
| `public/images/` | SVG assets |
| `src/assets/` | Local app artwork, screenshots and two sizes of the dusk landscape |
| `astro.config.mjs` | Canonical website origin |
| `deploy/` | Vultr/Docker hosting configuration and instructions |

The homepage follows the order in `src/data/studio.ts` and opens on zOrbit. Link to a specific product with `/#ztodo`, `/#zorbit`, `/#zdraft` or `/#ztab`. A tab change replaces the URL fragment. Arrow keys move between tabs, and Home and End jump to the first or last tab. Plain fragment links still work with JavaScript disabled.

Use the exact GitHub repository name as the tool ID. Verify the project uses the MIT License at `main/LICENSE` before adding it. Each product links to its own source and license. On a new zOrbit release, update the versioned download URL in `src/data/studio.ts` and confirm that it returns a Mac installer. zDraft uses its permanent installer URL. zTodo links to the app website and Ztab to the Chrome Web Store.

Import native app icons from `src/assets/` so Astro generates WebP variants for multiple pixel densities. Keep SVG icons in `public/images/`. The native icons include transparent margins around their artwork.

Link previews use `src/assets/z08-studio.jpg` for Open Graph and X cards. When the app lineup changes, update the 1200 × 630 JPEG and `studio.share` in `src/data/studio.ts`. Keep the wordmark and icons inside the center square for thumbnail crops. Astro generates a new image URL when the file changes.

Keep `newsletters` in publication order. The full English weekday and topic supply the accessible day and publication name. Use the publication’s verified subscription URL. The separate calendar links to a broader directory. When changing the lineup, review the About page and metadata for outdated references.

Check the default view at 1487 × 1058, 1280 × 720 and 390 × 844. Product changes should keep the newsletter heading in place. The dial previews all six selections without launching applications. Hovering previews an icon. Clicking or using the arrow keys selects it. On small screens and touch devices, the first selection replaces the hint with the Mac shortcut. The hint stays dismissed in the current tab using session storage when available.

Screenshot links open a full view on desktop and a close-up on phones. When replacing a screenshot, tune `preview.detail` in `src/data/studio.ts` to show the main content at 320 and 390 px. The left edge and vertical center are fractions of the original image. The scale sets the image width relative to a phone viewport up to 390 px wide. Check Fit to screen, zooming at a point, panning and returning focus with Escape.

When adding a page, update `src/pages/sitemap.xml.ts`. When changing the production domain, update `astro.config.mjs`, `public/robots.txt`, `src/data/analytics.ts`, the gateway configuration, and the Analytics web stream.

## Analytics

Copy `.env.example` to `.env` and set `PUBLIC_GOOGLE_ANALYTICS_ID` to your GA4 web stream measurement ID before building. With no ID configured, analytics and its cookie prompt are disabled.

The measurement ID is a public browser identifier, not a credential. Its deployment-specific value stays out of source control. Never put API keys or other secrets in `PUBLIC_` variables: Astro includes them in the browser build.

Analytics runs only on the HTTPS production hostnames listed in `src/data/analytics.ts`. Development, local previews, and other hostnames do not collect data. Visitors can accept or decline, and can change their choice using **Cookie settings** in the footer. The choice lasts 180 days. Before consent, no Google script or analytics request is sent. Withdrawing consent stops collection and removes the site's Analytics cookies.

In the GA4 web stream, enable page views, scrolls, and outbound clicks. Disable history-based page views for this static site so anchor links are not counted as new pages. Site search, form, video, and download measurement are unnecessary for the current pages. Advertising storage, Google signals, and advertising personalization are disabled in the integration.

After deployment, allow analytics in a browser and confirm a visit in **Realtime**. Project links use the enhanced-measurement `click` event with `link_url` and `link_domain`. Visitors who decline or block analytics do not appear in reports.

References: [Google consent mode](https://developers.google.com/tag-platform/security/guides/consent), [outbound click measurement](https://support.google.com/analytics/answer/13566436).

## Deployment

The site is hosted on a Vultr server using Docker and the server's existing Caddy HTTPS gateway. A small, isolated static-file service serves versioned builds. Deployments switch an atomic `current` symlink and keep previous releases for rollback.

See [the deployment guide](deploy/README.md) for setup, updates, verification, and rollback. Hostnames, SSH targets, gateway paths, and Docker network names belong in the ignored `.deploy.env` file. Only public example configuration is committed.

## Repository hygiene

Keep credentials, private account identifiers, infrastructure addresses, local paths, deployment receipts, and generated output out of commits. `.env` and `.deploy.env` are ignored; their example files contain placeholders only. Use GitHub's no-reply commit email when contributing. See [CONTRIBUTING.md](CONTRIBUTING.md).

## Assets

- The original black z08 wordmark is reversed over a dusk landscape. The favicon and touch icon retain the studio blue (`#1747BF`).
- The product selector uses the official zTodo, zOrbit, zDraft and Ztab artwork. See [asset sources](ASSETS.md) for the preview images.
- Inter is self-hosted through `@fontsource-variable/inter` under the [SIL Open Font License](https://github.com/rsms/inter/blob/master/LICENSE.txt).

Product names and brand artwork identify their respective projects. Do not assume that publishing this repository grants trademark rights.

## License

Website source code and documentation are available under the [MIT License](LICENSE). Brand artwork and third-party fonts retain their separate rights; see [ASSETS.md](ASSETS.md). Replace the studio and product branding when adapting the website for another project.
