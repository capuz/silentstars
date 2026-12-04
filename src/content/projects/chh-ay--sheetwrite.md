---
repo: "chh-ay/sheetwrite"
name: "sheetwrite"
description: "High-performance spreadsheet data grid for the web, powered by WebAssembly."
readmeQualityOk: true
url: "https://github.com/chh-ay/sheetwrite"
homepage: "https://www.sheetwrite.dev"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [73, 25]
topics: ["data-grid", "react", "spreadsheet", "svelte", "typescript", "vue", "webassembly", "xlsx"]
stars: 5
forks: 1
openIssues: 19
closedIssues: 303
watchers: 0
contributors: 1
recentReleases: 9
createdAt: "2026-07-15T01:29:10Z"
lastCommitAt: "2026-12-04T19:35:11Z"
lastReleaseAt: "2026-10-30T09:01:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 98
undervaluedScore: 70
maintainers: ["chh-ay", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9f2c597b0d9e806d4693ab57216542a3a01d2bfc0d4f8c5e46eedd000fb8e9d0/chh-ay/sheetwrite"
---

# Sheetwrite

A canvas spreadsheet and data grid backed by a Rust/WASM columnar engine, with an imperative core and React, Vue, and Svelte adapters.

[Documentation](https://www.sheetwrite.dev/docs/) ·
[Live showcases](https://www.sheetwrite.dev/showcases/) ·
[Release notes](https://www.sheetwrite.dev/docs/releases/) ·
[npm](https://www.npmjs.com/package/@sheetwrite/core)

## Use a framework adapter

Install one adapter. The core and the WASM engine install with it.

```sh
npm install @sheetwrite/react   # or: pnpm add, yarn add, bun add
```

```tsx
import { Sheetwrite } from "@sheetwrite/react";
import "@sheetwrite/react/styles.css";

const products = [
  { name: "Notebook", price: 12.5 },
  { name: "Pen", price: 2.25 },
];

<Sheetwrite
  columns={[
    { key: "name", title: "Name" },
    { key: "price", title: "Price", type: "currency" },
  ]}
  defaultRows={products}
  height={500}
  onGridChange={(event) => console.log(event.source, event.transaction.patches)}
/>;
```

Use the equivalent `Sheetwrite` export and package-local `styles.css` from `@sheetwrite/vue` or `@sheetwrite/svelte`. Framework components initialize WASM automatically on client mount.
