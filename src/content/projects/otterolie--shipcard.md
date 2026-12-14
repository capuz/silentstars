---
repo: "otterolie/shipcard"
name: "shipcard"
description: "Check social preview tags (Open Graph, X/Twitter cards) and whether search engines and AI assistants can find your site, before you deploy. JSON output built for AI agents."
readmeQualityOk: true
url: "https://github.com/otterolie/shipcard"
homepage: "https://www.npmjs.com/package/@otterolie/shipcard"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["ai-agents", "ai-search", "cli", "link-preview", "llms-txt", "meta-tags", "og-image", "open-graph", "robots-txt", "seo"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-06-05T07:27:34Z"
lastCommitAt: "2026-12-14T10:02:13Z"
lastReleaseAt: "2026-12-13T23:45:27Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 69
undervaluedScore: 51
maintainers: ["otterolie"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9c0ecb6888c4e4fd2f1b9bb30d40bcfbe07d611b42caa4182b2e91552355179/otterolie/shipcard"
---

# shipcard

Check how your site's links will look when they're shared, and whether search engines and AI assistants can find
it, before you deploy.

shipcard reads your built HTML and checks the Open Graph and X/Twitter card tags on every page. It loads the
images, simulates the preview on eleven platforms, and scores each page out of 100. It also checks robots.txt,
the sitemap, llms.txt, meta robots and JSON-LD. Every problem comes with the fix, usually a tag you can paste
into `<head>`.

```bash
npx @otterolie/shipcard ./dist
```

It works on a build folder, a single HTML file, stdin, a live URL or a sitemap. Nothing is uploaded anywhere, and
it doesn't need a browser.

## Quick start

```bash
# Check the build before deploying, using local images and skipping remote fetches
npx @otterolie/shipcard ./dist --offline

# Preview safe tag fixes for static HTML without touching files (drop --dry-run to apply)
npx @otterolie/shipcard fix ./dist --dry-run

# Check the live site from its sitemap after deploying
npx @otterolie/shipcard https://example.com/sitemap.xml

# Or install it as a dev dependency
npm i -D @otterolie/shipcard
```

Requires Node 22 or newer.
