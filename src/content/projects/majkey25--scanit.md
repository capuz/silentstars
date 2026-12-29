---
repo: "Majkey25/ScanIt"
name: "ScanIt"
description: "Simple Android document scanner: scan, save, and share PDF."
readmeQualityOk: true
url: "https://github.com/Majkey25/ScanIt"
homepage: "https://majkey25.github.io/ScanIt/"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [97]
topics: ["android", "document-scanner", "jetpack-compose", "kotlin", "ml-kit", "pdf"]
stars: 20
forks: 5
openIssues: 1
closedIssues: 10
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-08-07T07:10:48Z"
lastCommitAt: "2026-12-29T14:33:47Z"
lastReleaseAt: "2026-08-14T17:25:40Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 96
undervaluedScore: 49
maintainers: ["Majkey25", "dependabot[bot]", "zaiduuxd"]
openGraphImageUrl: "https://opengraph.githubassets.com/0eabd1195b0ff68c559c84e2e4afa16f92cceea4b6ca615bdf5f86851b5df703/Majkey25/ScanIt"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/majkey", "CUSTOM:https://github.com/Majkey25"]
---

ScanGlint scans documents to PDF on Android and the web. Both Android editions keep their package names, and the repository URLs stay the same.

  A deliberately simple Android document scanner for people who do not want to manage files.

New here? [Contribute to ScanGlint](https://github.com/Majkey25/ScanIt/blob/HEAD/CONTRIBUTING.md).

## Choose a document workflow

**Keep the original PDF** if you need its links, interactive fields or digital signatures. Editing an imported PDF starts with page images. A signature you draw in the editor becomes a visual mark.

```mermaid
flowchart TD
    Camera["Scan paper or choose gallery images"] --> Review["Scanner review"]
    Review --> Result["Result"]
    Result -->|Edit| Editor["Annotate page images"]
    PDF["Document tools → Open PDF"] --> Editor
    Editor -->|Save copy| Copy["New flattened document"]
    Result -->|Save| File["PDF or gallery images"]
```
