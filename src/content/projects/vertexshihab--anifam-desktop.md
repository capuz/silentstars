---
repo: "VertexShihab/AniFam-Desktop"
name: "AniFam-Desktop"
description: "AniFam for Windows & Linux — the AniFam Android app rebuilt as a native desktop app (Rust/Tauri) for watching anime on PC"
readmeQualityOk: true
url: "https://github.com/VertexShihab/AniFam-Desktop"
homepage: "https://github.com/VertexShihab/AniFam-Desktop/releases/latest"
language: "JavaScript"
languages: ["JavaScript", "Rust"]
languagePcts: [56, 24]
topics: ["anime", "anime-streaming", "desktop-app", "linux", "windows", "rust", "tauri"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-28T08:43:48Z"
lastCommitAt: "2026-12-27T10:37:40Z"
lastReleaseAt: "2026-12-26T09:26:51Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 52
maintainers: ["VertexShihab"]
openGraphImageUrl: "https://opengraph.githubassets.com/57bc7db80455509cc5c5556e67e86d6f68b3ffe6da04825070af163aaf9cf7d4/VertexShihab/AniFam-Desktop"
---

# AniFam — Windows (Tauri v2 / Rust)

AniFam for PC — the Windows version of the AniFam Android app for watching
anime. Same Liquid Glass design, player, downloads, Sub/Dub, community and
watchparty — rebuilt with Rust + Tauri, so the Windows installer stays small.

**[Download the latest release](https://github.com/VertexShihab/AniFam-Desktop/releases/latest)**
— Windows setup (.exe) or MSI.

## Screenshots

| Home (dark) | Home (light) |
| --- | --- |
|  |  |

| Details (dark) | Details (light) |
| --- | --- |
|  |  |

| Watch page | Player settings |
| --- | --- |
|  |  |

| History & watch stats (dark) | History & watch stats (light) |
| --- | --- |
|  |  |

## Credits

- **AniFam** — the original Android app, its servers and API, which this
  PC version is built on.
- **HiAnime** — streaming source shown in the player.

## Build

```sh
cargo tauri build
```

Windows installers are built by GitHub Actions (`.github/workflows/build.yml`)
on `v*` tags and published directly to the GitHub Release.
