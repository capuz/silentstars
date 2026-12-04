---
repo: "ChronicStone/typed-xlsx"
name: "typed-xlsx"
description: "Type-safe Excel (.xlsx) reports for TypeScript: typed schemas, real formulas, styles, native Excel tables and streaming exports in Node.js, Bun and Deno."
readmeQualityOk: true
url: "https://github.com/ChronicStone/typed-xlsx"
homepage: "https://typed-xlsx.chronicstone.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [79]
topics: ["excel", "excel-export", "type-safe", "typescript", "xlsx", "excel-reporting", "excel-table", "nodejs", "schema-driven", "streaming"]
stars: 173
forks: 6
openIssues: 0
closedIssues: 13
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2023-12-02T00:33:08Z"
lastCommitAt: "2026-12-04T19:54:52Z"
lastReleaseAt: "2023-12-07T14:04:12Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 44
maintainers: ["ChronicStone", "github-actions[bot]", "posthog-eu[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/59e078010d163c09edccc6fc3c7ffc21e2152d0020b1dbaafe379e5613becc30/ChronicStone/typed-xlsx"
---

&nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

typed-xlsx is a TypeScript library for generating Excel files. You define the columns of a report once, typed against your row type, and it writes the .xlsx for you: header row, values, number formats and styles. If an accessor points to a field that doesn't exist on your type, it doesn't compile.

It works the same for a simple data export and for a big styled report. Formulas, totals, Excel tables and charts are all optional, you add them to the schema when you need them. For large exports there's a streaming version that takes the same schema.

It only writes .xlsx files, it doesn't read them.

```bash
npm install typed-xlsx
```

No runtime dependencies. Works on Node.js, Bun, Deno, browsers and Workers. In a browser or a Worker without Node's zlib, use `await workbook.toBlob()`: it compresses with the Web `CompressionStream` and gives the same file size as Node, where `toUint8Array()` would store the parts uncompressed. See [Installation](https://typed-xlsx.chronicstone.dev/getting-started/installation).
