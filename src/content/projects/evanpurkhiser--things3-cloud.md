---
repo: "evanpurkhiser/things3-cloud"
name: "things3-cloud"
description: "A CLI client for Things 3 backed by Things Cloud"
readmeQualityOk: true
url: "https://github.com/evanpurkhiser/things3-cloud"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
stars: 56
forks: 14
openIssues: 4
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-12T22:35:06Z"
lastCommitAt: "2026-12-15T14:09:21Z"
lastReleaseAt: "2026-04-02T15:53:47Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 68
undervaluedScore: 22
maintainers: ["evanpurkhiser", "github-actions[bot]", "joaodrp"]
openGraphImageUrl: "https://opengraph.githubassets.com/217d1c2dd2f815527c7f433846b7a72502ede27d29d5ee0d9d4b97fff501011a/evanpurkhiser/things3-cloud"
---

# things3-cloud

A Rust command-line client for [Things 3](https://culturedcode.com/things/)
that talks directly to the Things Cloud API.

```bash
things3 find --query "rent" --deadline "<=2026-03-31"
things3 new "Follow up with team" --when today
things3 schedule <task-id> --deadline 2026-04-10
things3 mark <task-id> --done
```

## Install

Via Homebrew:

```bash
brew install evanpurkhiser/personal/things3-cloud
```

Via Arch Linux AUR:

```bash
yay -S things3-cloud
```

From crates.io:

```bash
cargo install things3-cloud
```

From source:

```bash
cargo install --path .
```

## Configure auth

```bash
things3 set-auth
```

You can also set credentials via environment variables:

```bash
export THINGS3_EMAIL="you@example.com"
export THINGS3_PASSWORD="your-password"
```

Environment variables override values in the auth file.

## Supported features

Roadmap items are tracked in [`ROADMAP.md`](https://github.com/evanpurkhiser/things3-cloud/blob/HEAD/ROADMAP.md).

- [x] Configure auth with `set-auth` (stored in XDG state)
- [x] Incremental sync with local cache for fast startup
- [x] `--no-sync` flag to skip cloud sync and use local cache only
