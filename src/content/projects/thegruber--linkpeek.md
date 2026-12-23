---
repo: "thegruber/linkpeek"
name: "linkpeek"
description: "Fast, SSRF-safe link preview and URL preview library. Open Graph (OG, OpenGraph) scraper that unfurls URL metadata, oEmbed, Twitter Cards and favicons in TypeScript, Node.js, Bun, Deno and Cloudflare Workers."
readmeQualityOk: true
url: "https://github.com/thegruber/linkpeek"
homepage: "https://linkpeek.js.org/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [76]
topics: ["link-preview", "nodejs", "open-graph", "ssrf", "typescript", "cloudflare-workers", "edge-runtime", "json-ld", "oembed", "twitter-cards"]
stars: 20
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-03-20T20:16:29Z"
lastCommitAt: "2026-12-23T10:41:32Z"
lastReleaseAt: "2026-07-31T22:34:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 50
maintainers: ["thegruber", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1187513665/c4569d92-f3a2-49da-904b-deb619ecdb32"
discussionCount: 1
---

Paste a link into Slack and you get a card with a title, a description and an image. linkpeek is a TypeScript library for building those link previews (unfurling, in Slack's words). Give it a URL and it fetches the page, reads the Open Graph, Twitter Card and JSON-LD tags, and hands you one typed object. It works in Node.js, Bun, Deno and Cloudflare Workers.

Most pages keep all of that in `<head>`, so linkpeek stops reading there and drops the rest of the download. That's why it's fast on big pages, and why it gets by with one dependency.

```bash
npm install linkpeek
```

```typescript
import { preview } from "linkpeek";

const result = await preview("https://github.com");

result.title;        // "GitHub · Change is constant. GitHub keeps you ahead. · GitHub"
result.description;  // "Join the world's most widely adopted…"
result.image;        // "https://images.ctfassets.net/8aevphvgewt8/…/OG_image.jpg"
result.siteName;     // "GitHub"
result.favicon;      // "https://github.githubassets.com/favicons/favicon.svg"
```
