---
repo: "swyxio/swyxdotio"
name: "swyxdotio"
description: "This is the repo for swyx's blog - Blog content is created in github issues, then posted on swyx.io as blog pages! Comment/watch to follow along my blog within GitHub"
readmeQualityOk: true
url: "https://github.com/swyxio/swyxdotio"
homepage: "https://swyx.io"
language: "JavaScript"
languages: ["JavaScript", "Svelte"]
languagePcts: [67, 30]
topics: ["jamstack", "netlify", "static-site", "svelte", "sveltekit", "tailwindcss"]
stars: 418
forks: 52
openIssues: 42
closedIssues: 458
watchers: 14
contributors: 30
recentReleases: 0
createdAt: "2017-10-22T06:35:18Z"
lastCommitAt: "2026-12-12T18:49:36Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "legacy_hero"]
healthScore: 96
undervaluedScore: 38
maintainers: ["swyxio"]
openGraphImageUrl: "https://opengraph.githubassets.com/112097807b16d5000f42a9bfc0b7c11d4d19211f2363da1010df96638fba410e/swyxio/swyxdotio"
discussionCount: 3
---

# swyx's personal site

swyx's personal site, using:

- SvelteKit 2 + Svelte 5
- Tailwind 3 + Tailwind Typography
- `marked` + `shiki` for markdown rendering (replaced mdsvex/remark)
- Cloudflare Workers with Static Assets (hybrid: prerendered static pages + on-demand SSR posts, edge-cached)
- GitHub Issues as CMS

If you want to make a site based on this, see https://github.com/swyxio/swyxkit for a cleaner starter template

## Architecture / rendering

- **Static (prerendered at build):** `/about`, `/portfolio`, `/subscribe`.
- **Dynamic + edge-cached:** `/`, `/ideas`, `/podcasts`, `/[slug]`, `/rss.xml`, `/sitemap.xml`,
  `/og/*`, and selected `/api/*` routes.
  Rendered on demand on Cloudflare Workers and stored in the Cache API via `src/hooks.server.js`
  until `s-maxage` expires, so new posts appear without a rebuild and serving is O(1).
  Versioned OG responses and public read-count GETs retain their public cache headers; most other
  cached dynamic responses are returned to the browser as `private, no-store` to avoid an
  additional cache layer outside the Worker.
