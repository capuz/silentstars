---
repo: "validatedpatterns-sandbox/secure-agent-workspace"
name: "secure-agent-workspace"
description: "Secure Agent Workspace"
readmeQualityOk: true
url: "https://github.com/validatedpatterns-sandbox/secure-agent-workspace"
language: "Python"
languages: ["Python"]
languagePcts: [82]
stars: 14
forks: 24
openIssues: 8
closedIssues: 23
watchers: 1
contributors: 14
recentReleases: 0
createdAt: "2026-07-27T20:45:07Z"
lastCommitAt: "2026-12-10T17:59:54Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 94
undervaluedScore: 57
maintainers: ["LinoyBitan1", "mtalvi", "Hadar301"]
openGraphImageUrl: "https://opengraph.githubassets.com/8fb4f32ca63d3becb1c8ef90d680e17cab94b17967777f19d830ce58ad459640/validatedpatterns-sandbox/secure-agent-workspace"
---

# Secure Agent Workspace

Secure Agent Workspace (SAW) gives each user an isolated AI agent workspace on
OpenShift. Every workspace runs NVIDIA OpenShell with an OpenClaw or NemoClaw
agent. Keycloak handles sign-in, only the owner can reach a workspace, and
provider keys stay outside the agent.

A workspace runs on one of three backends:

| Backend | Runs as | Use it when |
|---|---|---|
| **VM** (default) | One OpenShift Virtualization VM per user | You want the strongest isolation and the most tested path |
| **Container** | Pods in per-user namespaces, using the OpenShell Kubernetes driver | You don't have virtualization or want faster starts |
| **Kata** | Container workspaces in OpenShift sandboxed containers | You want container workspaces with VM-backed pod isolation |

This repository implements NVIDIA's
[Secure Agent Workspace reference design](https://docs.nvidia.com/enterprise-reference-architectures/secure-agent-workspace-reference-design/latest/openshift-virtualization-reference-implementation.html)
as a Red Hat Validated Pattern.

**Video walkthrough: from cluster installation to a working workspace**
