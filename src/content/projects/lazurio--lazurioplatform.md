---
repo: "Lazurio/LazurioPlatform"
name: "LazurioPlatform"
description: "Lazurio Platform: source-available TypeScript product and codebase for CLI, Launchpad, Folder Factory, and shared contracts."
readmeQualityOk: true
url: "https://github.com/Lazurio/LazurioPlatform"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 19
forks: 2
openIssues: 538
closedIssues: 195
watchers: 0
contributors: 10
recentReleases: 0
createdAt: "2026-09-08T17:36:35Z"
lastCommitAt: "2026-12-29T15:43:21Z"
lastReleaseAt: "2026-09-27T23:33:42Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 36
maintainers: ["immakermatty", "annavesela"]
openGraphImageUrl: "https://opengraph.githubassets.com/1ec8c4f463f40a02b059c3f6ebf7d0c369f74bee0a84cc24126f44440a45bc7e/Lazurio/LazurioPlatform"
---

# Lazurio Platform

> **Approved target update, 2026-10-06 (root 0192, since 2026-11-14 decisions 0245, 0246 and 0247):** [Account and Environment access](https://github.com/Lazurio/LazurioPlatform/blob/HEAD/docs/environment-access.md) refines organizational admission: Lazurio membership and full/app grants, optional GitHub for visitors, Organization Admin approval of the exact Headscale device, and delegated same-Organization sharing. Conflicting older target statements below are superseded; implemented behavior and evidence remain baseline only until a qualified migration. No runtime changes in this documentation update.

Lazurio runs in an **Environment**, a Linux virtual machine on a server. A person's
computer runs [Lazurio App](https://github.com/Lazurio/lazurio-app), never Lazurio itself
([decision 0266](https://github.com/Lazurio/LazurioPlatform/blob/HEAD/docs/decision-register.md#0266--an-environment-is-a-linux-virtual-machine-a-persons-computer-runs-an-app-never-lazurio)).

**Install Lazurio with one command** in a Linux virtual machine (x64 or arm64):

```sh
curl --proto '=https' --tlsv1.2 -fsSL https://lazurio.ai/install | sh
```
