---
repo: "MahmoudAbdalrhmanMohamed/resux"
name: "resux"
description: "HTML-first resumable web framework with .vue single-file components and file-based routing: the server renders HTML and serializes state, the browser loads handlers only on interaction."
readmeQualityOk: true
url: "https://github.com/MahmoudAbdalrhmanMohamed/resux"
homepage: "https://resux-docs.vercel.app/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["framework", "fullstack", "hydration", "islands", "jamstack", "javascript", "metaframework", "nitro", "nodejs", "partial-hydration"]
stars: 6
forks: 0
openIssues: 3
closedIssues: 4
watchers: 0
contributors: 5
recentReleases: 5
createdAt: "2026-04-30T23:02:32Z"
lastCommitAt: "2026-12-29T10:59:54Z"
lastReleaseAt: "2026-11-26T21:43:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 67
maintainers: ["MahmoudAbdalrhmanMohamed", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/5636ce0815f6267eca08d1058ee0ae20a80557d358bf4ce31cdf019cbb040eb5/MahmoudAbdalrhmanMohamed/resux"
---

# Resux

**Resux** stands for **Resumability + User Experience (UX)**.

Resux is an HTML-first web framework with a custom resumable runtime. It uses familiar `.vue` files and file-based routing, but normal Resux components do **not** use Vue hydration or the Vue runtime. The compiler renders HTML on the server, serializes the state needed to continue, and loads browser handler code when interaction actually needs it.

**Status:** Stable. Resux follows Semantic Versioning, and changes are documented in the [changelog](https://github.com/MahmoudAbdalrhmanMohamed/resux/blob/main/CHANGELOG.md).

**Working on the framework?** [AGENTS.md](https://github.com/MahmoudAbdalrhmanMohamed/resux/blob/main/AGENTS.md) states the rules a change has to follow.

📖 **Documentation:** https://resux-docs.vercel.app/

## See it running

**NŪN** is a ceramics studio storefront built with Resux: a shop, collections, product pages, a journal and a cart, served as HTML and resumed in the browser only where an interaction needs it.

- **Live storefront:** <https://nun-studio.vercel.app>
- **Documentation:** <https://resux-docs.vercel.app>

## Why Resux

Resux is centered on explicit runtime cost:
