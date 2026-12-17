---
repo: "MYuitsu/OpenMatrix9"
name: "OpenMatrix9"
description: "OpenMatrix9 workbench for FreeCAD with a Rust core and independently authored SVG icons."
readmeQualityOk: true
url: "https://github.com/MYuitsu/OpenMatrix9"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
stars: 10
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-10-06T07:35:47Z"
lastCommitAt: "2026-12-17T05:28:49Z"
lastReleaseAt: "2026-12-03T08:46:17Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 51
maintainers: ["MYuitsu", "claude", "vn-Jay3Designer"]
openGraphImageUrl: "https://opengraph.githubassets.com/b2fc11a58a2e52e839fd96ff52fe946e68d9a678949b52aae9ffd2020fd77304/MYuitsu/OpenMatrix9"
---

OpenMatrix9

  Shape a ring, set stones, estimate metal weight and prepare the model for 3D printing.

## Get started

Choose the **All-in-One** archive for your platform from [Releases](https://github.com/MYuitsu/OpenMatrix9/releases). Extract it, then open the file below.

| Windows x64 | macOS 15+ · Apple Silicon | Ubuntu 24.04 x64 |
| :--- | :--- | :--- |
| `Start-OM9.cmd` | `OpenMatrix9.app` | `OpenMatrix9/om9` |

On Ubuntu, use a graphical session with a supported GPU and install `zenity` for file dialogs.

With Rust and the [native dependencies](https://github.com/MYuitsu/OpenMatrix9/blob/HEAD/tools/ci/README.md#windows-standalone-build) ready, run this command from the repository root.

```sh
python tools/cargo_logged.py build --release -p om9-app --bin om9 -j 2
```

The executable goes in `target/release/`, logs in `build/logs/` and local preferences in `.om9/settings/`.

## Technical progress

OpenMatrix9 runs as a standalone application. Rust manages the document, undo history and interface. OCCT handles solid modeling and openNURBS handles 3DM exchange.
