---
repo: "saschb2b/okf-studio"
name: "okf-studio"
description: "A fast, native desktop reader for Open Knowledge Format bundles. Point it at a folder to explore concepts, follow links, and see the structure of what you know."
readmeQualityOk: true
url: "https://github.com/saschb2b/okf-studio"
homepage: "https://saschb2b.github.io/okf-studio/"
language: "TypeScript"
languages: ["TypeScript", "Rust"]
languagePcts: [48, 38]
topics: ["agents", "knowledge-graph", "markdown", "okf", "viewer"]
stars: 61
forks: 11
openIssues: 0
closedIssues: 4
watchers: 3
contributors: 6
recentReleases: 0
createdAt: "2026-06-28T03:02:06Z"
lastCommitAt: "2026-12-15T10:06:52Z"
lastReleaseAt: "2026-07-11T01:52:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 39
maintainers: ["saschb2b", "isolomatov-gd", "lutfi-zain"]
openGraphImageUrl: "https://opengraph.githubassets.com/21347844ae8e2a728fcb0dede5b570ede9bf074d347691f2597d9e4e69c64cba/saschb2b/okf-studio"
---

&nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

OKF Studio is a desktop reader for [Open Knowledge Format](https://github.com/GoogleCloudPlatform/knowledge-catalog/tree/main/okf) bundles. It finds bundles in a folder and opens the author's index. Follow a link in the text to see the same concept highlighted in the graph.

Local reading works offline. Opening a folder leaves its Markdown and YAML untouched. No account is required.

Free and open source under the [MIT license](https://github.com/saschb2b/okf-studio/blob/HEAD/LICENSE). Built with [Tauri 2](https://tauri.app/): a Rust core plus the system webview.

## Download

Current builds are on the [releases page](https://github.com/saschb2b/okf-studio/releases/latest), with install options on the [download page](https://saschb2b.github.io/okf-studio/download/).

| Platform | Formats |
|----------|---------|
| Windows | `.msi` or NSIS `.exe` (x64) |
| Linux | `.deb` or AppImage (x86_64) |
| macOS | Build from source, see [Develop and run](#develop-and-run) |

There is no macOS build in the release matrix. Builds are not code-signed, so your OS may show an "unverified publisher" prompt on first launch.
