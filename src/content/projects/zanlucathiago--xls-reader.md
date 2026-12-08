---
repo: "zanlucathiago/xls-reader"
name: "xls-reader"
description: "Zero-dependency reader for legacy .xls (BIFF8 / Excel 97–2003) files. Returns each sheet as a grid of typed cells. Runs in Node and the browser."
readmeQualityOk: true
url: "https://github.com/zanlucathiago/xls-reader"
homepage: "https://zanlucathiago.github.io/xls-reader/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["biff8", "excel", "ole2", "parser", "spreadsheet", "typescript", "xls", "browser", "nodejs", "sheetjs-alternative"]
stars: 22
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-07-06T02:55:00Z"
lastCommitAt: "2026-12-08T18:00:33Z"
lastReleaseAt: "2026-12-06T02:14:51Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 76
undervaluedScore: 38
maintainers: ["zanlucathiago", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1290529032/edac7944-2c84-4c5a-aea0-cffddf91164e"
discussionCount: 0
---

Runs in Node and the browser — it only needs `Uint8Array` / `DataView`. It ships
as **~3.8 KB min+gzip with zero runtime dependencies**, dual ESM/CJS, fully typed,
and published to npm with [provenance](https://docs.npmjs.com/generating-provenance-statements).

```bash
npm install xls-reader
# or: pnpm add xls-reader / yarn add xls-reader
```

## Contents

- [Why this exists](#why-this-exists)
- [Usage](#usage)
- [Convert an .xls to JSON](#convert-an-xls-to-json)
- [Command line](#command-line)
- [API](#api)
- [Comparison](#comparison)
- [Supported](#supported)
- [Limitations](#limitations)
- [FAQ](#faq)
- [Versioning](#versioning)
- [Contributing](#contributing)

## Why this exists

Modern readers like [ExcelJS](https://github.com/exceljs/exceljs) only handle the
newer `.xlsx` (OOXML) format. The de-facto `.xls` reader,
[SheetJS](https://sheetjs.com), **no longer publishes to the npm registry** — its
last npm release (`0.18.5`) is frozen with known advisories, and fixed versions
ship only from its own CDN. Installing from a CDN means `npm audit` and
Dependabot can't see the package, so you lose automated vulnerability alerts.
