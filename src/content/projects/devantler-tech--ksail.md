---
repo: "devantler-tech/ksail"
name: "ksail"
description: "One CLI to create Kubernetes clusters on your laptop or in the cloud and deploy to them with GitOps. kubectl, Helm, Flux, ArgoCD and SOPS are built in. Use it from the terminal, a desktop app, a web UI, VS Code or an AI assistant. Local clusters only need Docker."
readmeQualityOk: true
url: "https://github.com/devantler-tech/ksail"
homepage: "https://ksail.devantler.tech/"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["cli", "github-copilot", "kubernetes", "mcp-server", "tui", "chat", "developer-tool", "gitops", "provisioner", "argocd"]
stars: 168
forks: 19
openIssues: 194
closedIssues: 1984
watchers: 3
contributors: 12
recentReleases: 0
createdAt: "2023-12-31T16:17:15Z"
lastCommitAt: "2026-12-29T14:30:12Z"
lastReleaseAt: "2024-01-09T01:26:48Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 98
undervaluedScore: 45
maintainers: ["devantler", "botantler-2[bot]", "botantler-1[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/489c87a372c484c10cbde63e58d6e9b27cd4a2ccccf52962e08ccdf4d5ca37b0/devantler-tech/ksail"
fundingLinks: ["GITHUB:https://github.com/devantler-tech", "GITHUB:https://github.com/devantler"]
discussionCount: 1
---

# 🛥️🐳 KSail

KSail brings Kubernetes cluster setup, application deployment and everyday operations into one tool.
Create local clusters with Docker, or work with supported cloud providers and existing Kubernetes
clusters. Use it from your terminal, VS Code or an AI assistant.

📖 **[Documentation](https://ksail.devantler.tech)** · **[Quickstart](https://ksail.devantler.tech/start/quickstart/)** ·
**[VS Code Marketplace](https://marketplace.visualstudio.com/items?itemName=devantler-tech.ksail-vscode)** · **[Support](#community--support)**

## Why KSail

A local Kubernetes setup usually means installing and connecting Kind or K3d, kubectl, Helm, a GitOps
engine and SOPS, often with scripts in between. KSail embeds those tools in one program and drives them
from one `ksail.yaml`.

- **Same commands everywhere.** Create, update and delete a cluster the same way in Docker on your laptop
  or at a supported cloud provider.
- **No lock-in to KSail's own format.** It writes the native files, such as `kind.yaml` and Talos patches,
  so the original tools still work on your project.
- **GitOps from the first cluster.** Add Flux or ArgoCD when you create the project.
