---
repo: "gwaysys/supd"
name: "supd"
description: "supervisor like"
readmeQualityOk: true
url: "https://github.com/gwaysys/supd"
language: "Go"
languages: ["Go"]
languagePcts: [91]
topics: ["supervisor", "supervisord", "go", "golang"]
stars: 7
forks: 4
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2019-09-03T13:26:51Z"
lastCommitAt: "2026-12-02T09:23:20Z"
lastReleaseAt: "2026-04-20T02:51:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 69
undervaluedScore: 42
maintainers: ["free1139"]
openGraphImageUrl: "https://opengraph.githubassets.com/88fd47860d6e666f7bedbd5c39e8cd66459ffb397e77b6e73bdec73234972e50/gwaysys/supd"
---

# Install

supd ships as a single static Go binary. There are two supported ways to
obtain it:

## Build from source

Clone the repository and build the binary in place. This release line is built
with **Go 1.10.8** in GOPATH mode; all third-party code is frozen in `vendor/`,
so the build itself needs no network access:

```text
git clone https://github.com/gwaysys/supd.git
cd supd
script/build-go110.sh            # build -> bin/supd (dynamic)
script/build-go110.sh --static   # build -> bin/supd (static)
sudo ./bin/supd setup install    # install into /usr/local/bin + /etc/supd
sudo ./bin/supd setup clean      # uninstall (leaves /etc/supd for manual removal)
```

`script/build-go110.sh` uses `/usr/local/go1.10.8` by default (override with
`GO110`), and satisfies go1.10's GOPATH requirement through a symlink under
`var/gopath` (git-ignored).
