---
repo: "BackendStack21/odek"
name: "odek"
description: "Minimal Go autonomous agent runtime — One binary. One loop. Zero frameworks. ReAct (Reasoning + Acting + Verify)"
readmeQualityOk: true
url: "https://github.com/BackendStack21/odek"
homepage: "https://odek.21no.de/"
language: "Go"
languages: ["Go"]
languagePcts: [93]
stars: 12
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-17T15:22:46Z"
lastCommitAt: "2026-12-29T17:37:54Z"
lastReleaseAt: "2026-05-17T20:11:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 78
undervaluedScore: 42
maintainers: ["jkyberneees", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/2eca2b2461377277b4655133bbefb7c2dd61a9f972cc1a5862a221cf002ffe1c/BackendStack21/odek"
fundingLinks: ["GITHUB:https://github.com/BackendStack21"]
---

# odek

**Minimal Go autonomous agent runtime — tiny dep tree, small static binary, instant startup.**

One binary. One loop. Zero frameworks. ReAct (Reasoning + Acting) — think, therefore act.

```bash
# One-line install (macOS/Linux, checksum-verified prebuilt binary):
curl -fsSL https://odek.21no.de/install.sh | sh

# Or install from a v2 release tag (requires Go ≥ 1.27.5 — see GETTING_STARTED.md).
# Do not use @latest: Go ignores v2 tags on this module path and would
# install an older v1 release.
go install github.com/BackendStack21/odek/cmd/odek@v2.11.2

# Use (provider env key — DEEPSEEK_API_KEY for the default provider)
export DEEPSEEK_API_KEY=sk-...
odek                                    # full-screen terminal interface
odek run "How many lines in go.mod?"    # one task, one answer
# → 3 lines
```

**Build requirements:** Go **1.27.5 or newer**. The `go` directive in `go.mod` pins this floor because earlier toolchains ship reachable standard-library CVEs; CI additionally runs `govulncheck` on every push/PR so new advisories fail the build.
