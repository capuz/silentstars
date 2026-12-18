---
repo: "cenk1cenk2/schema-companion.nvim"
name: "schema-companion.nvim"
description: "yaml-companion.nvim reloaded with custom matchers, Kubernetes and Kubernetes CRD definitions."
readmeQualityOk: true
url: "https://github.com/cenk1cenk2/schema-companion.nvim"
language: "Lua"
languages: ["Lua"]
languagePcts: [100]
topics: ["nvim-plugin", "neovim-plugin"]
stars: 71
forks: 4
openIssues: 3
closedIssues: 15
watchers: 2
contributors: 13
recentReleases: 0
createdAt: "2024-08-07T19:32:46Z"
lastCommitAt: "2026-12-18T22:25:00Z"
lastReleaseAt: "2025-09-02T21:35:17Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 97
undervaluedScore: 27
maintainers: ["cenk1cenk2"]
openGraphImageUrl: "https://opengraph.githubassets.com/39858a3ddadf2d325b61f492a09f1d94bb063ded48ee3d57da73fd88adde0407/cenk1cenk2/schema-companion.nvim"
---

# schema-companion.nvim

**Forked from the original repository [someone-stole-my-name/yaml-companion.nvim](https://github.com/someone-stole-my-name/yaml-companion.nvim) and expanded for a bit more modularity.**

> **Important**
>
> This plugin has been rewritten to be more modular and extendable. All the setup and configuration of the repository has changed. You can use the `legacy` branch if you want to use the old version while migrating.

## Features

- Works and intended to work with multiple language servers. Adapter based system, where you can define different configurations per language server.
- Can match multiple schemas at the same time, where the user can narrow down between the candidates.
- Supports arbitrary matchers to detect schema based on content.
  - Kubernetes resources can be matched utilizing the repository [yannh/kubernetes-json-schema](https://github.com/yannh/kubernetes-json-schema). 
  - Kubernetes CRD definitions can be matched utilizing the repository [datreeio/CRDs-catalog](https://github.com/datreeio/crds-catalog).
