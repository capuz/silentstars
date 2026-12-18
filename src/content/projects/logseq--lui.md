---
repo: "logseq/lui"
name: "lui"
description: "Cross-platform UI for OCaml"
readmeQualityOk: true
url: "https://github.com/logseq/lui"
homepage: "https://logseq.github.io/lui/"
language: "OCaml"
languages: ["OCaml"]
languagePcts: [63]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-08-24T06:30:48Z"
lastCommitAt: "2026-12-18T08:58:39Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 89
undervaluedScore: 45
maintainers: ["tiensonqin", "megayu", "RCmerci"]
openGraphImageUrl: "https://opengraph.githubassets.com/76200012da57d8574e6071e879685d073d6c4ec83507a92be03d61907da11a73/logseq/lui"
---

# LUI

Updating an existing application? See the [API migration guide](https://github.com/logseq/lui/blob/HEAD/docs/api-migrations.md)
for constructor, wire-contract and behavior changes.

LUI is a retained, cross-platform UI runtime written in OCaml and powered by
[`ocaml-signal`](https://github.com/logseq/ocaml-signal). Application code,
state, diffing, and patch generation stay in OCaml; each backend applies those
patches to real UI objects:

- **Web desktop (experimental)**: an [OCaml desktop host](https://github.com/logseq/lui/blob/HEAD/platform/desktop/README.md)
  runs the Melange frontend in the system WebView, with OS packaging and signed
  full/file-delta update tooling. Initial macOS startup and DMG checks passed;
  production delivery qualification remains pending under
  [ADR 0005](https://github.com/logseq/lui/blob/HEAD/docs/adr/0005-ocaml-web-desktop-host.md).
- **Apple**: one SwiftUI backend shared by iOS and macOS (`platform/apple`,
  `LUIAppleBackend` Swift package).
- **Web**: a Melange companion library (`platform/web/melange`) plus the
  shared stylesheet and icon set (`platform/web/src`).
