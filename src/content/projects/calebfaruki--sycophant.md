---
repo: "calebfaruki/sycophant"
name: "sycophant"
description: "The zero-trust framework for autonomous AI agents."
readmeQualityOk: true
url: "https://github.com/calebfaruki/sycophant"
language: "Rust"
languages: ["Rust"]
languagePcts: [72]
topics: ["agent-framework", "ai", "devops", "kubernetes", "rust", "zero-trust", "agent-runtime", "agentic-security", "ai-agents", "cilium"]
stars: 18
forks: 2
openIssues: 6
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-03-29T13:20:20Z"
lastCommitAt: "2026-11-30T14:15:59Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 59
undervaluedScore: 32
maintainers: ["calebfaruki"]
openGraphImageUrl: "https://opengraph.githubassets.com/c745f3ff996d2bd6ddd365fa54a8539a46d6a0df5e39825027f893307dba6e1e/calebfaruki/sycophant"
---

The zero-trust framework for autonomous AI agents.

Sycophant hosts autonomous AI agents in a Kubernetes cluster built on least privilege, zero knowledge and defense in depth. It treats everything the agent produces as adversarial.

> **Pre-release and under active development.** Expect sharp edges.

## Why Sycophant

Most agent frameworks are built for capability, not containment. Isolation is something you bolt on, if you remember to.

Hosted platforms take the other extreme. The model, your data, and the agent all live on their infrastructure. You get controls, but they are settings on machines you do not own, backed by promises you have to trust.

Sycophant is neither. Your data lives on infrastructure you choose. The agent answers only to the people you list, and to their bound chat handles. Containment is the default, not an add-on.

## What a compromised agent can't do

Assume the agent is fully subverted: prompt injection, a poisoned tool, a bad model. Kubernetes itself contains it. Each tenant is a namespace and each component is a pod. The agent still cannot:
