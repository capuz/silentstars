---
repo: "wandercom/chiron"
name: "chiron"
description: "A portable, target-agnostic software-factory core: content-addressed evidence with segregation-of-duties, a data-only target boundary, invariant-kernel + FE<->BE contract analyzers, and a fail-closed generic-core purity guard."
readmeQualityOk: true
url: "https://github.com/wandercom/chiron"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 6
forks: 10
openIssues: 10
closedIssues: 5
watchers: 1
contributors: 12
recentReleases: 2
createdAt: "2026-07-08T00:36:50Z"
lastCommitAt: "2026-12-26T12:01:23Z"
lastReleaseAt: "2026-10-04T18:44:52Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 84
undervaluedScore: 64
maintainers: ["jmc-wander", "shanebarakat", "CamTosh"]
openGraphImageUrl: "https://opengraph.githubassets.com/23605ab681a7f0731e3b85b035345dce805aec9115635ea25117aacc63dd3aa0/wandercom/chiron"
---

# Software Factory

Factory coordinates an ordinary repository task with a Validator, a resident strategic Orchestrator, and independent Coder and Tester conversations. Start with `factory run NAME TASK --repo /path/to/repository`. No catalog, approved-model list, signatures or human ratification are required.

The current workflow is [docs/SOFTWARE-FACTORY.md](https://github.com/wandercom/chiron/blob/HEAD/docs/SOFTWARE-FACTORY.md).

## Install

For Wander machines, the local provisioning installer now ships in this repository:

```bash
gh api -H "Accept: application/vnd.github.raw" repos/wandercom/chiron/contents/install.sh | bash
```

It downloads a checksummed `factory-setup` release binary, or builds the Go installer
from this repository when no matching release asset exists. The source fallback
requires Go. It provisions the pinned Factory checkout from `wandercom/chiron` and
writes machine-specific agent commands. Run `factory-setup --dry-run` to inspect its
plan, or build locally with `go build ./cmd/factory-setup`. The Go installer lives in
`cmd/factory-setup` and `internal/setup`; the Python runtime and its `make install`
workflow remain available below.
