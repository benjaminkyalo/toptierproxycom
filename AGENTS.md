# Project rules
- Render sponsor and provider logos through the shared ProviderLogo component so assets and visibility treatments remain consistent across placements.
- Keep focused blog refreshes in the final editorial expansion module, merging optional metadata with bodies and rendering sources in both live and prerendered articles; this preserves URLs and prevents stale batch content from overriding verified updates.
- Store expanded comparison briefs as individually lazy-loaded articles with a shared catalog and publishing helpers; live pages, search, sitemap and prerendered HTML must use the same content without adding unbenchmarked providers to the benchmark registry.
- Render route metadata through the root HeadContent and remove static fallback metadata only at client startup; non-JavaScript readers retain static metadata while live pages avoid conflicting canonicals.- Each comparison has one main URL (its stored slug); swapped-name /vs/ URLs redirect to it with a canonical to the main URL and stay out of the sitemap, so Google never sees duplicate pairs.
- Do not add @tanstack/react-start: the app is a Vite SPA (main.tsx + prerender), and that package makes the sandbox preview run SSR-only without CSS or client JS.

- Serve brand images needed on www.toptierproxy.com from public assets or stable public CDNs; Lovable `/__l5e/` asset paths return 404 on the self-hosted site.
