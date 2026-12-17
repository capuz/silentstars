---
repo: "ferret-linux/zfetch-rs"
name: "zfetch-rs"
description: "zfetch a fast & good looking fetch tool ( written in rust )."
readmeQualityOk: true
url: "https://github.com/ferret-linux/zfetch-rs"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-05T11:01:48Z"
lastCommitAt: "2026-12-17T10:19:40Z"
lastReleaseAt: "2026-03-25T12:18:56Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 60
maintainers: ["itzNOELdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/686b0294daa0e5e412e9aee0c490218fc56ce4bf68651e0c5cd341e197a9567a/ferret-linux/zfetch-rs"
---

Official Fetch Script/Application on Zodium Project.

Why use zfetch ?
1. written in rust .
2. minimal .
3. looks good .
4. easy to configure ( has a tui menu to configure looks) .
5. has multiple build in themes .
6. resizes itself accoring to terminals dimentions.

## Command Line Arguments

| Argument | Description |
|----------|-------------|
| `-o, --os [DISTRO]` | Show distro art: auto-detected, or a specific one (e.g. `--os arch`) |
| `-i, --image [PATH]` | Show an image instead of ASCII art (Kitty graphics protocol: kitty, ghostty, wezterm, konsole). Optional path |
| `-c, --config` | Open the interactive config editor |
| `-r, --refresh` | Re-detect cached values (GPU, shell version, WM/desktop shell, font, package counts) |
| `--print-config` | Print the default, fully commented config file |
| `-v, --version` | Print the version |

### Environment

| Variable | Effect |
|----------|--------|
| `NO_COLOR` | Any non-empty value disables colors ([no-color.org](https://no-color.org)) |
| `ZFETCH_TIMINGS=1` | Print how long each module took, and when it finished, to stderr |
