---
repo: "rileyhilliard/rr"
name: "rr"
description: "Easily sync code to a remote machine and run commands there. That's it."
readmeQualityOk: true
url: "https://github.com/rileyhilliard/rr"
homepage: "https://rr.steamfield.io"
language: "Go"
languages: ["Go"]
languagePcts: [84]
stars: 215
forks: 11
openIssues: 1
closedIssues: 59
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-01-08T16:30:38Z"
lastCommitAt: "2026-12-29T10:28:26Z"
lastReleaseAt: "2026-01-10T13:48:08Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 40
maintainers: ["rileyhilliard", "dependabot[bot]", "camjac251"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e6fee66819551e387389ce092a7bcdc8238d4a29ebfc5b5145f536cde9e7b67/rileyhilliard/rr"
---

# rr (Road Runner)

Full documentation and demos: [rr.steamfield.io](https://rr.steamfield.io/)

---

rr syncs your working tree to one or more remote machines over rsync and SSH, runs a command there, and streams the output back. It picks whichever host is free, locks it so two runs don't collide, and can split one test suite into shards that run on several hosts at once.

```bash
rr run "make test"           # sync, run on the first free host, stream output back
rr test                      # a named task; parallel tasks fan out across every host
rr test-api -- tests/auth -x # forward args to scope a task to one path
```

It's a single Go binary with a YAML config. Each remote needs SSH access and rsync. There's no agent or daemon to install on it.
