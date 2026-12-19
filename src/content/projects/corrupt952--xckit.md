---
repo: "corrupt952/xckit"
name: "xckit"
description: "CLI tool for managing Xcode String Catalogs (.xcstrings)"
readmeQualityOk: true
url: "https://github.com/corrupt952/xckit"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["cli", "go", "i18n", "ios", "localization", "xcode", "xcstrings"]
stars: 5
forks: 0
openIssues: 1
closedIssues: 26
watchers: 0
contributors: 2
recentReleases: 3
createdAt: "2025-07-15T01:11:22Z"
lastCommitAt: "2026-12-19T09:27:38Z"
lastReleaseAt: "2026-11-27T12:24:25Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 95
undervaluedScore: 75
maintainers: ["corrupt952", "renovate[bot]", "yobidashi-naruo[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/360c7e4e2981bd6e1974e0f87252bc4ab505a81f41daa1561814fd7406cd5e40/corrupt952/xckit"
---

# xckit

CLI tool for managing Xcode String Catalogs (.xcstrings).

---

## Key Features

- List, filter, and inspect translation keys
- Detect untranslated keys with variation-level detail (`--detail` flag)
- Set translations with plural/device variation support (`--plural`, `--device` flags)
- Translation progress tracking with key-level and string-unit-level counting
- CSV export/import for spreadsheet-based translation workflows
- Full support for plural, device, nested, and substitution variations (read and write)
- `needs_review` and `stale` state recognition
- Stale key management (list, remove, dry-run)
- Atomic file writes for data safety
- Single Go binary — no Xcode required, works on Linux CI

---

## Installation

### go install

```bash
go install github.com/corrupt952/xckit@latest
```

### mise

```bash
mise use -g github:corrupt952/xckit
```

mise checks the download against the digest GitHub reports for the release asset and verifies its GitHub artifact attestation.
