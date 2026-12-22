---
repo: "wonderg/kubemask"
name: "kubemask"
description: "KubeMask is your privacy layer between AI assistants and Kubernetes."
readmeQualityOk: true
url: "https://github.com/wonderg/kubemask"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 7
forks: 8
openIssues: 58
closedIssues: 29
watchers: 0
contributors: 10
recentReleases: 9
createdAt: "2026-12-16T00:21:09Z"
lastCommitAt: "2026-12-22T08:52:55Z"
lastReleaseAt: "2026-12-22T08:56:36Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 86
undervaluedScore: 66
maintainers: ["wonderg", "Custard-dev", "kanalia7355"]
openGraphImageUrl: "https://opengraph.githubassets.com/1757b2907c4edbdc8f6237c6d4256f2f6dbb1dc47c0d2cd112bc9c4508d2d56c/wonderg/kubemask"
---

# KubeMask

**KubeMask is your privacy layer between AI assistants and Kubernetes.**

Pasting a manifest into an AI chat can expose internal names, private registry URLs and environment values. KubeMask helps you troubleshoot Kubernetes without sharing your production YAML.

Inspect your resources locally. If you want AI help, review a fictional example before you share it. KubeMask restores names in the reply on your machine.

KubeMask works offline by default. Try the bundled examples without a cluster, kubeconfig or AI account.

[Install with Homebrew](#install-with-homebrew) · [Local inspection](#inspect-a-service) · [Use your own manifests](#use-your-own-manifests) · [Browser chat](#copy-a-prompt-into-a-browser-chat) · [Live inspection](#optional-read-only-collection)

## Why KubeMask?

**Local diagnostics.** Use [`inspect`](#inspect-a-service) to check Pod readiness, workload replicas, endpoints and named ports for a Service. Add [`--diagnose`](#diagnose-backend-health) to investigate container restarts and stalled rollouts. Inspection never sends a report to an AI provider.
