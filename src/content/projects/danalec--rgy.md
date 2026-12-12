---
repo: "danalec/rgy"
name: "rgy"
description: "A fast, native file search engine and launcher for Windows, Linux and macOS — name search, content search, and a daemon behind both."
readmeQualityOk: true
url: "https://github.com/danalec/rgy"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["cli", "daemon", "developer-tools", "file-search", "filesystem", "full-text-search", "grep", "index", "launcher", "linux"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-11-12T03:31:36Z"
lastCommitAt: "2026-12-12T18:56:01Z"
lastReleaseAt: "2026-12-08T21:07:22Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 15
maintainers: ["danalec"]
openGraphImageUrl: "https://opengraph.githubassets.com/f06216ae1062c268b047a4212929042b1812bf7f7a52ab748a73d9a65a8aa5a4/danalec/rgy"
---

# rgy

Whole-filesystem name search and content search in one stack. It indexes the
names on your disks once, then answers **which file?** and **what is inside
it?** in a single query, with rgx's content engine underneath.

```sh
searchctl --root ~ "invoice ext:pdf"      # which file
searchctl --root ~ "invoice grep:tesla"   # and what is inside it
```

## See it work

Two faces, one daemon. Click either one to watch it move.

## Install

The current release is **0.2.0**, and the crates are at **0.2.0**. The
[release page](https://github.com/danalec/rgy/blob/HEAD/docs/release-0.2.0.md) is the changelog.

**One line** installs the tool, the daemon and the launcher:

```sh
# Windows
irm https://raw.githubusercontent.com/danalec/rgy/main/install.ps1 | iex

# Linux, macOS and FreeBSD
curl -fsSL https://raw.githubusercontent.com/danalec/rgy/main/install.sh | bash
```
