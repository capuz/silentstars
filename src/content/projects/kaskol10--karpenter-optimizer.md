---
repo: "kaskol10/karpenter-optimizer"
name: "karpenter-optimizer"
description: "💰 Cost optimization tool for Karpenter NodePools. Analyzes Kubernetes cluster usage and provides AI-powered recommendations to reduce AWS EC2 costs while maintaining performance."
readmeQualityOk: true
url: "https://github.com/kaskol10/karpenter-optimizer"
language: "Go"
languages: ["Go", "JavaScript"]
languagePcts: [59, 41]
topics: ["aws", "cost-optimization", "docker", "ec2", "go", "helm", "karpenter", "kubernetes", "kubernetes-tools", "node-pool"]
stars: 79
forks: 6
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2025-12-01T13:48:12Z"
lastCommitAt: "2026-12-27T10:34:01Z"
lastReleaseAt: "2025-12-03T08:36:41Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 49
maintainers: ["kaskol10", "claude", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ab81c1a8f86daf5e8e2610e7afe558216454698f069162fd49643196a75b3506/kaskol10/karpenter-optimizer"
discussionCount: 1
---

# Karpenter Optimizer

💰 **Cost optimization tool for Karpenter NodePools**. Analyzes Kubernetes cluster usage and provides AI-powered recommendations to reduce AWS EC2 costs while maintaining performance.

Karpenter Optimizer helps you optimize your Karpenter NodePool configurations by analyzing actual cluster usage and providing intelligent, cost-effective instance type recommendations. Get visual before/after comparisons showing cost and resource savings.

## ✨ Features

- 🎯 **Automatic Workload Discovery**: Automatically fetch workloads from your Kubernetes cluster
- 🩺 **What needs attention**: the Overview opens with a ranked list of what is down, stuck, at risk or costs more than it has to, each with its evidence and a link to act on it: nodes that are down and what is stuck on them, pods that cannot start, drains that budgets block, model servers and gateway in trouble, idle GPU nodes, risky Spot types and oversized NodePools.
