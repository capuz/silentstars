---
repo: "molis-ai/molis-work"
name: "molis-work"
description: "Goal truth source shared by people and Agent Runtimes"
readmeQualityOk: true
url: "https://github.com/molis-ai/molis-work"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 6
forks: 0
openIssues: 3
closedIssues: 4
watchers: 0
contributors: 7
recentReleases: 1
createdAt: "2026-08-15T15:29:17Z"
lastCommitAt: "2026-12-01T11:59:32Z"
lastReleaseAt: "2026-09-11T08:26:09Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 50
maintainers: ["yijunw0212"]
openGraphImageUrl: "https://opengraph.githubassets.com/2a5cede13bc83ef7a5a959c573c896ad372a3b676b8f041579d9b606300f7d24/molis-ai/molis-work"
---

# Molis Work

> **Decision 70 (2026-11-28) Transition Notice**: All new code and reviews follow [`AGENTS.md`](https://github.com/molis-ai/molis-work/blob/HEAD/AGENTS.md), [Decision 70](https://github.com/molis-ai/molis-work/blob/HEAD/specs/post-anticorruption-roadmap/reference/decisions.md#decision-70), and the [Slimming & Unified Permissions Spec](https://github.com/molis-ai/molis-work/blob/HEAD/specs/slimming-and-unified-permissions/spec.md).
> Core target: enforce only the 12 Bucket C hard security floors (`C-01..C-12`) under the Non-Interference Principle; unify all plugins on unique UUIDs, per-partition SQLite databases, a single ExtensionHost, and lazy `srcdoc` iframes (zero runtime signing or plugin semver); consolidate default-permanent grants and same-scope cross-capability access (`scope_default`) in `UnifiedPermissionService`; and rebuild Plugin Studio as a specialized Coding Agent.
> Any pre-113 notes below describing legacy database-version refusal, Home-level plugin DBs, publisher signing, Seatbelt sandboxing, or `tooling/versions.json` are transition-era records and will be updated or retired with code in Batches `113-2`–`113-8`.
