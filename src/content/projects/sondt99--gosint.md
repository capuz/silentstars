---
repo: "sondt99/gosint"
name: "gosint"
description: "OSINT tooling for Git / GitHub"
readmeQualityOk: true
url: "https://github.com/sondt99/gosint"
homepage: "https://gosint.nosiaht.com"
language: "Go"
languages: ["Go"]
languagePcts: [84]
stars: 6
forks: 0
openIssues: 0
closedIssues: 51
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-12-10T18:03:36Z"
lastCommitAt: "2026-12-14T09:54:33Z"
lastReleaseAt: "2026-12-11T05:00:25Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 61
maintainers: ["sondt99"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b143f61f6dbcf589df6c249b6e2f6d3dbfd80889462f427875bdc9812da19c9/sondt99/gosint"
---

# gosint

Name a GitHub account and read what it has left in public: its repositories, the organizations it quietly works inside, the advisories that credit it, the addresses in its commits, and the people it actually builds with.

**No AI anywhere.** Every record comes from a measured probe against a real endpoint, and every record says whether it was stated by GitHub or inferred by this tool.

Three faces, one engine: a CLI, a terminal UI and a web UI all read the same typed records.

## Install

Download a binary for Linux, macOS or Windows from the [releases page](https://github.com/sondt99/gosint/releases). Each release carries a `checksums.txt` to check the download against, and the binary needs nothing installed beside it.

With a Go toolchain:

```bash
go install github.com/sondt99/gosint/cmd/gosint@latest
```

Or build from source:

```bash
git clone https://github.com/sondt99/gosint && cd gosint
go build -o gosint ./cmd/gosint    # binary in this directory: run it as ./gosint
go install ./cmd/gosint            # or put it on your PATH, in $(go env GOPATH)/bin
```

No Node is needed to build. The web UI's compiled assets are committed and embedded in the binary.
