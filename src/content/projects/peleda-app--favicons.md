---
repo: "peleda-app/favicons"
name: "favicons"
description: "Free, privacy-first favicon & logo API: any site's icon as a clean, sandboxed SVG with light/dark theme colours. One Rust binary, self-hostable."
readmeQualityOk: true
url: "https://github.com/peleda-app/favicons"
homepage: "https://favicons.page"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [49, 44]
topics: ["api", "bimi", "brand-logos", "cloudflare", "dark-mode", "docker", "email-client", "favicon", "favicon-api", "favicons"]
stars: 197
forks: 0
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-19T21:06:35Z"
lastCommitAt: "2026-12-27T12:44:43Z"
lastReleaseAt: "2026-12-26T06:23:21Z"
status: "newborn"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 96
undervaluedScore: 35
maintainers: ["kriakiku"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1464664174/d7b3f5f7-687f-4453-ba0e-c41a05559f0f"
fundingLinks: ["GITHUB:https://github.com/kriakiku"]
---

**Any website's icon as a clean, safe SVG, with colours that fit every theme.**

[**Try it on favicons.page**](https://favicons.page) · [Docs](https://favicons.page/docs/) · [API](https://github.com/peleda-app/favicons/blob/HEAD/docs/api/overview.md) · [Self-hosting](https://github.com/peleda-app/favicons/blob/HEAD/docs/self-hosting/install.md) · [Security](https://github.com/peleda-app/favicons/blob/HEAD/docs/security/model.md)

## One URL per site

```html
<img src="https://favicons.page/color/discord.com" width="32" height="32" alt="">
```

No key, no query parameters, CORS open. Every response is an edge-to-edge SVG,
and its headers carry the colours to put around it:

```
x-icon-shape: square            x-icon-light-plate: #ebecfa
x-icon-fill: bleed              x-icon-dark-plate:  #181b3f
x-icon-accent: #5a67f2          x-icon-dark-text:   #6b77f3
```

Or let the server draw the badge for you, on a square, a rounded
square, an iOS-style superellipse or a circle. It follows the viewer's light or dark theme
by itself; add `/light` or `/dark` to pin one:

```html
<img src="https://favicons.page/color/discord.com/superellipse" width="40" height="40" alt="">
```
