---
repo: "NecRaul/lain-upload"
name: "lain-upload"
description: "A simple CLI file uploader for multiple file-hosting services, with optional clipboard copy"
readmeQualityOk: true
url: "https://github.com/NecRaul/lain-upload"
homepage: "https://pypi.org/project/lain-upload/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["lain", "pomf", "python", "0x0", "catbox", "file-upload", "gofile", "kuroneko", "litterbox", "pixeldrain"]
stars: 14
forks: 1
openIssues: 1
closedIssues: 4
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2023-08-29T08:15:37Z"
lastCommitAt: "2026-12-29T22:48:43Z"
lastReleaseAt: "2026-06-20T05:04:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 53
maintainers: ["NecRaul"]
openGraphImageUrl: "https://opengraph.githubassets.com/b58359291edac6a3657659c993b713b1b941bf8fe84dc371c55cd7951ef7c603/NecRaul/lain-upload"
---

# lain-upload

A simple CLI file uploader for multiple file-hosting services, with optional clipboard copy.

## Installation

### Via PyPI (Recommended)

You have the option to choose between the standard version (`lain-upload`) or the desktop version (`lain-upload[clipboard]`), which adds clipboard support for auto-copying links.

> **Note**
>
> For brevity, the examples below use the desktop version.

#### With pip (Basic)

```sh
pip install "lain-upload[clipboard]"
```

#### With pipx (Isolated)

```sh
pipx install "lain-upload[clipboard]"
```

#### With uv (Best)

The most efficient way to install or run `lain-upload`.

```sh
# Permanent isolated installation
uv tool install "lain-upload[clipboard]"

# Run once without installing
uvx --with "lain-upload[clipboard]" lain-upload <file1> <file2> <file3>

# Run in scripts or ad-hoc environments
uv run --with "lain-upload[clipboard]" lain-upload <file1> <file2> <file3>
```
