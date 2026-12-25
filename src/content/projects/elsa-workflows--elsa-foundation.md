---
repo: "elsa-workflows/elsa-foundation"
name: "elsa-foundation"
description: "Foundational building blocks and shared infrastructure for the Elsa Workflows ecosystem"
readmeQualityOk: true
url: "https://github.com/elsa-workflows/elsa-foundation"
homepage: "https://elsafoundation.dev"
language: "C#"
languages: ["C#", "TypeScript"]
languagePcts: [73, 20]
topics: ["csharp", "dotnet", "elsa", "workflows"]
stars: 13
forks: 5
openIssues: 628
closedIssues: 2225
watchers: 0
contributors: 10
recentReleases: 1
createdAt: "2026-05-08T13:32:29Z"
lastCommitAt: "2026-12-25T03:39:19Z"
lastReleaseAt: "2026-10-07T15:44:19Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 95
undervaluedScore: 61
maintainers: ["sfmskywalker", "elsa-workflows-codex[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/11e76b84411ea65c80f4d24a5149013170529bbf4c2c8833e025f91cb2f2a20a/elsa-workflows/elsa-foundation"
discussionCount: 2
---

# Elsa Foundation

`elsa-foundation` is the transitional Elsa 4 foundation workspace.

The repository contains the Elsa backend, Studio and extensions:

- `essentials/`: built-in backend libraries, tests and build analyzers.
- `server/apps/`: deployable backend hosts.
- `studio/`: the Studio shell, shared UI, tests and frontend tooling.
- `extensions/<capability>/`: optional backend implementations, tests and Studio components where present.

Open `Elsa.Server.slnx` for the Server and backend extensions, or `studio/Elsa.Studio.slnx` for Studio.

Shared engineering documentation, tools and workflows remain at the root. Public Elsa 4 documentation source lives in `website/docs/` and syncs to GitBook. Server and Studio retain independent builds and package identities.

These repositories develop the Elsa 4 preview. Elsa 3 uses the separate [elsa-core](https://github.com/elsa-workflows/elsa-core) and [elsa-studio](https://github.com/elsa-workflows/elsa-studio) repositories.
