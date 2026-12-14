---
repo: "ahzs645/reviter"
name: "reviter"
description: "Fully client-side Revit inspection and experimental RVT geometry conversion in the browser"
readmeQualityOk: true
url: "https://github.com/ahzs645/reviter"
homepage: "https://projects.ahmadjalil.com/reviter/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["bim", "client-side", "ifc", "revit", "threejs", "webassembly"]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-07-10T14:32:26Z"
lastCommitAt: "2026-12-14T19:54:04Z"
status: "thriving"
tags: []
healthScore: 88
undervaluedScore: 56
maintainers: ["ahzs645", "claude", "codex"]
openGraphImageUrl: "https://opengraph.githubassets.com/f54e8db662ed7df0e6143293854f15428dce2fe7f4a19ec9c665009e87ed3559/ahzs645/reviter"
---

# Reviter

Reviter is a local-only Revit inspection and experimental geometry conversion library with a browser studio and a Node extraction command. A local `.rvt`, `.rfa`, `.rte`, or `.rft` file can be opened from the browser file picker and converted in a dedicated Web Worker, or processed directly into an open format from the command line. The application has no file upload route, account system, telemetry, or remote conversion service.

Live client-only application: **https://projects.ahmadjalil.com/reviter/**

Every push to `main` is tested, built as a static Vite application, and deployed to GitHub Pages by [`.github/workflows/pages.yml`](https://github.com/ahzs645/reviter/blob/HEAD/.github/workflows/pages.yml). The Pages build is separate from the existing Vinext/Cloudflare build but reuses the same React interface, converter library, Web Workers, and WebAssembly decoders.

Most of what is known about the format was arrived at by measuring, and that
record — what was probed, what the controls said, what was tried and rejected —
lives in [`docs/`](https://github.com/ahzs645/reviter/blob/HEAD/docs/README.md) rather than here. This file describes what
Reviter does now.
