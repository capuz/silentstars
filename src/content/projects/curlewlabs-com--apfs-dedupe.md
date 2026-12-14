---
repo: "curlewlabs-com/apfs-dedupe"
name: "apfs-dedupe"
description: "Safe APFS clone deduplication for macOS — fclones detection + a windowless, ACL-complete apply"
readmeQualityOk: true
url: "https://github.com/curlewlabs-com/apfs-dedupe"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [53, 47]
topics: ["apfs", "clonefile", "deduplication", "disk-space", "fclones", "macos", "cli", "command-line-tool", "copy-on-write", "dedupe"]
stars: 16
forks: 2
openIssues: 6
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 9
createdAt: "2026-05-25T23:08:52Z"
lastCommitAt: "2026-12-14T09:51:10Z"
lastReleaseAt: "2026-12-14T07:45:58Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 89
undervaluedScore: 50
maintainers: ["jeffwall-curlewlabs", "curlewlabs-renovate[bot]", "michelinux"]
openGraphImageUrl: "https://opengraph.githubassets.com/56665ddb83aecf13099fd7c5a94d3b6606bfc9933f498334fac12f8b987831bd/curlewlabs-com/apfs-dedupe"
---

# apfs-dedupe

Reclaim disk on macOS by replacing byte-identical duplicate files with **APFS
clones** - independent files that share storage copy-on-write until one is modified.

Finding duplicates is a solved problem - [`fclones`](https://github.com/pkolaczk/fclones)
does it well, so this tool delegates detection to it. The hard part is the **apply**,
and that's the point of `apfs-dedupe`: it is **crash-safe** (no instant where the file
is missing, even if the process dies mid-swap), **re-verifies the bytes** against a
frozen clone immediately before replacing, stays **symlink- and TOCTOU-safe** when run
as root over user-writable directories, and preserves a file's metadata in full -
**including its ACLs**, which other reflink dedupers drop.

**Dry-run is the default. It shows what it would reclaim and changes nothing - you
opt into changes with `--apply`.**

## Quick start

```sh
brew install fclones python               # Python 3.12 or newer, as python3 on PATH
git clone https://github.com/curlewlabs-com/apfs-dedupe.git
cd apfs-dedupe
./apfs-dedupe.sh --scope ~/Projects       # dry-run: shows what it would reclaim
```
