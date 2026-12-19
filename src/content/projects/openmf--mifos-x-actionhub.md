---
repo: "openMF/mifos-x-actionhub"
name: "mifos-x-actionhub"
description: "GitHub Actions Workflows for Multi-Platform App Development"
readmeQualityOk: true
url: "https://github.com/openMF/mifos-x-actionhub"
language: "Shell"
languages: ["Shell"]
languagePcts: [100]
topics: ["actions", "ci-cd", "github-actions", "kmp-sample"]
stars: 5
forks: 6
openIssues: 5
closedIssues: 2
watchers: 4
contributors: 82
recentReleases: 0
createdAt: "2024-11-30T21:13:09Z"
lastCommitAt: "2026-12-19T16:48:45Z"
lastReleaseAt: "2026-02-09T18:36:41Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 80
undervaluedScore: 69
maintainers: ["therajanmaurya", "MobileByteLabsCommunity", "tdaly-mifos"]
openGraphImageUrl: "https://opengraph.githubassets.com/706922c76404dd13089d61b63a65f490c992e5d91ec12da61448925eac46dc73/openMF/mifos-x-actionhub"
---

# GitHub Actions Workflows for Multi-Platform App Development

&copy; 2026 [Mifos Initiative](https://github.com/openMF)

---

## The reusable workflow set

> **Developer source of truth: [`DEVELOPMENT.md`](https://github.com/openMF/mifos-x-actionhub/blob/HEAD/DEVELOPMENT.md)** — the topology, who owns what,
> the **"where does my change go?" router**, and the ordered change procedure. `CLAUDE.md` /
> `AGENTS.md` point AI agents at it. Read it before changing anything here or in a child repo.

These reusable workflows form a **3-tier repository chain** — this orchestrator fans out to dedicated
per-platform publish ladders, all under `openMF`:

```
Consumer (kmp-project-template + forks)        Tier 1 — thin wrapper
    └─ uses openMF/mifos-x-actionhub/.github/workflows/<name>.yaml@v1.0.X →
openMF/mifos-x-actionhub  (THIS REPO)          Tier 2 — orchestrator
    └─ uses openMF/mifos-x-actionhub-publish-*-kmp@v2.0.X →
openMF/mifos-x-actionhub-publish-{android,     Tier 3 — per-platform build / sign / publish ladders
                    apple,desktop,web}-kmp
```

**Orchestrator workflows** (`.github/workflows/`):
