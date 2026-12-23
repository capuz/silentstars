---
repo: "olafkfreund/PFactory"
name: "PFactory"
description: "PFactory (Plan Factory) — AI planning & governance incubator. Ingests project plans, enriches with live org/cloud context (Backstage, K8s/OpenShift/Azure/AWS/GCP, Terraform), runs architecture/security/best-practice/feasibility gates, and emits governed GitHub epics + child issues for AIFactory to execute."
readmeQualityOk: true
url: "https://github.com/olafkfreund/PFactory"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [76, 21]
stars: 6
forks: 0
openIssues: 3
closedIssues: 340
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-03T18:32:25Z"
lastCommitAt: "2026-12-23T09:56:29Z"
lastReleaseAt: "2026-06-10T00:10:28Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 56
maintainers: ["olafkfreund", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/29d1910b1487548d806ce7df1ed2fe37385d5997ef6f4d0f09a72b047d76f4e1/olafkfreund/PFactory"
---

# PFactory — Plan Factory

**The planning and governance node that sits in *front* of the AI execution
agents.** The first stage of the Factory line, alongside
[AIFactory](https://github.com/olafkfreund/AIFactory) (builds) and
TFactory (verifies): **PFactory plans and governs the work.**

> **What's new (June 2026):** the signed Task Contract can now pin the build
> model/provider via **`PFACTORY_EXECUTION_MODEL`** (e.g. `gemini-2.5-pro` →
> antigravity) — so a governed plan drives AIFactory on Gemini (or any provider)
> end-to-end through the trusted fast path (v0.6.16).

Hand PFactory a request — uploaded as docx / pdf / markdown, or via the MCP
control plane, a CLI, or a GitHub issue/discussion. PFactory:
