---
repo: "aws-solutions-library-samples/global-capacity-orchestrator-on-aws"
name: "global-capacity-orchestrator-on-aws"
description: "AI/ML and HPC at planetary scale. One API. Every Accelerator. Any Region. MIT-0 licensed."
readmeQualityOk: true
url: "https://github.com/aws-solutions-library-samples/global-capacity-orchestrator-on-aws"
homepage: "https://aws-solutions-library-samples.github.io/global-capacity-orchestrator-on-aws/"
language: "Python"
languages: ["Python"]
languagePcts: [93]
topics: ["amazon-bedrock", "aws", "aws-cdk", "aws-solutions", "distributed-training", "eks", "eks-auto-mode", "generative-ai", "gpu", "hpc"]
stars: 57
forks: 11
openIssues: 0
closedIssues: 78
watchers: 1
contributors: 12
recentReleases: 0
createdAt: "2026-04-23T18:47:27Z"
lastCommitAt: "2026-11-30T15:16:55Z"
lastReleaseAt: "2026-04-30T15:49:09Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 43
maintainers: ["Jmevorach", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1219314144/e33fc7d7-253d-46f8-81ea-f34962222e58"
---

**Global Capacity Orchestrator (GCO)** runs accelerated workloads — LLM training and inference, batch ML, HPC — on [EKS Auto Mode](https://docs.aws.amazon.com/eks/latest/userguide/automode.html) clusters in as many AWS Regions as you configure, behind one [IAM](https://aws.amazon.com/iam/)-authenticated [API](https://github.com/aws-solutions-library-samples/global-capacity-orchestrator-on-aws/blob/HEAD/docs/API.md), [CLI](https://github.com/aws-solutions-library-samples/global-capacity-orchestrator-on-aws/blob/HEAD/docs/CLI.md) and [MCP server](https://github.com/aws-solutions-library-samples/global-capacity-orchestrator-on-aws/blob/HEAD/gco_mcp/README.md).
It finds where NVIDIA GPU, [Trainium](https://aws.amazon.com/ai/machine-learning/trainium/), [Inferentia](https://aws.amazon.com/ai/machine-learning/inferentia/) and CPU capacity actually is, places jobs there, and serves inference endpoints with automatic cross-Region failover.
