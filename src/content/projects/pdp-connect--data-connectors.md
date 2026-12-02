---
repo: "PDP-Connect/data-connectors"
name: "data-connectors"
description: "Connector library for PDPP data sources"
readmeQualityOk: true
url: "https://github.com/PDP-Connect/data-connectors"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["consent", "data-portability", "lfdt", "oauth", "pdpp", "personal-data"]
stars: 6
forks: 8
openIssues: 17
closedIssues: 9
watchers: 0
contributors: 15
recentReleases: 0
createdAt: "2026-07-17T16:44:17Z"
lastCommitAt: "2026-12-01T23:52:29Z"
lastReleaseAt: "2026-08-01T02:34:50Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 86
undervaluedScore: 60
maintainers: ["tnunamak", "callumflack", "volod-vana"]
openGraphImageUrl: "https://opengraph.githubassets.com/c58445147fca09032b1f94fb3b43e1636506b915c34ef90656802f74167462af/PDP-Connect/data-connectors"
---

# Data Connectors

This repository holds connectors that collect a person's own data from a platform, such as an API, a signed-in website or an exported file, and emit it as records in the format of the [PDPP Collection Profile](https://github.com/PDP-Connect/data-connectors/blob/HEAD/docs/spec/collection-profile.md). Each connector is a directory in `connectors/`. The runtime and tools they share are in `packages/polyfill-connectors/`.

## Contribute a connector

1. Follow [AUTHORING.md](https://github.com/PDP-Connect/data-connectors/blob/HEAD/AUTHORING.md). It takes you from install to an open PR, step by step, and says how to choose each manifest setting.
2. For a browser connector, also follow the [browser connector guidelines](https://github.com/PDP-Connect/data-connectors/blob/HEAD/CONNECTOR-GUIDELINES.md). They say what works in the desktop app and in the mobile app.
3. Sign off each commit with `git commit -s`. If AI helped with a commit, add an `Assisted-by: AI` trailer. [CONTRIBUTING.md](https://github.com/PDP-Connect/.github/blob/main/CONTRIBUTING.md) gives the full policy.
