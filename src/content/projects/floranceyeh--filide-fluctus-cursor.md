---
repo: "FloranceYeh/Filide-Fluctus-Cursor"
name: "Filide-Fluctus-Cursor"
description: "Windows dynamic cursor overlay engine supporting .ffcpack cursor packs, .ffmpack animation packs, and community extension packs"
originalDescription: "Windows 动态光标覆盖层引擎，支持 .ffcpack 光标包、.ffmpack 动效包与社区拓展包"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/FloranceYeh/Filide-Fluctus-Cursor"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
stars: 67
forks: 4
openIssues: 1
closedIssues: 3
watchers: 1
contributors: 3
recentReleases: 7
createdAt: "2026-12-24T00:07:43Z"
lastCommitAt: "2026-12-27T15:28:45Z"
lastReleaseAt: "2026-12-27T08:41:18Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 38
maintainers: ["FloranceYeh", "linnin233", "wutong233"]
openGraphImageUrl: "https://opengraph.githubassets.com/f7c66a942d45cffdd00f4c4aed81ae0a59330603f041c940a2adbaea5dd577bf/FloranceYeh/Filide-Fluctus-Cursor"
---

# Filide-Fluctus-Cursor

A dynamic cursor engine built on a Rust Cargo Workspace. Windows currently provides the complete system cursor runtime; macOS and Linux initially reuse the shared functionality and preview pipeline. It uses the original vector cursors from [Filide-Cursor](https://github.com/FloranceYeh/Filide-Cursor) (**Filide Cursor**) and the [Filide-Font](https://github.com/FloranceYeh/Filide-Font) font (**FilideFontSC**).

> **Naming note**: **Filide** represents the static visual style (such as **Filide Cursor** and **Filide Font**); *Fluctus* (wave / flow) represents the dynamic language of that style in motion. **Filide Fluctus Cursor** (may be shortened to **Fluctus Cursor**; do not shorten it to **Filide Cursor**) is a dynamic cursor engine built in pure Rust. It does not inject into target processes, **uses only about 5 MB of background memory when the GUI is not open**, and automatically sleeps when the cursor is still.

## Preview

The above assets were rendered in real time directly from `assets/packs/filide-cursor.ffcpack` and `FilideFontSC` by the project's built-in script. To regenerate them, run:

```shell
python3 scripts/generate_promo_assets.py
```
