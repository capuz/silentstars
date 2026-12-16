---
repo: "BerriAI/moyai"
name: "moyai"
description: "A self-hosted coding agent for background work - works with Claude Code, Codex, OpenCode & 100+ providers"
readmeQualityOk: true
url: "https://github.com/BerriAI/moyai"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
stars: 370
forks: 60
openIssues: 6
closedIssues: 10
watchers: 1
contributors: 10
recentReleases: 10
createdAt: "2026-09-30T01:41:01Z"
lastCommitAt: "2026-12-16T02:12:59Z"
lastReleaseAt: "2026-12-16T01:53:02Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 92
undervaluedScore: 27
maintainers: ["yassin-berriai", "devin-ai-integration[bot]", "moe-berri"]
openGraphImageUrl: "https://opengraph.githubassets.com/68ccfa520ca25381c5715a274cc2117dd5e4b2afcbe280efa55a3928b3d95a92/BerriAI/moyai"
---

# Moyai v2

Self-hosted orchestration layer for coding agents (Claude Code, Codex, Hermes, and custom ACP harnesses) running inside isolated sandboxes on Kubernetes.

## Architecture

```
packages/
  shared/   # Zod schemas, ACP/runner protocol, harness & blueprint catalogs
  runner/   # In-sandbox TypeScript ACP v1 runner, activity probe, workspace checkpointing
  server/   # Fastify API, Temporal session worker, Drizzle/Postgres, OpenSandbox SDK, LiteLLM, OTel
  web/      # Moyai React 19 / Vite / Tailwind / shadcn UI
charts/
  moyai/    # Portable Kubernetes (default) and Fast Sandbox (Firecracker KVM) Helm chart
```

### Runtime Profiles

- **Portable Kubernetes (`portable`, default)**: Warm Kubernetes Pod pool via OpenSandbox (`@alibaba-group/opensandbox`) or namespace-local StatefulSet warm endpoints. Works on any standard EKS/GKE/AKS cluster without KVM or privileged host access.
- **Fast Sandbox (`fast-sandbox`, optional)**: Same Moyai control plane and runner protocol backed by Firecracker microVM slots (`charts/moyai/values-fast-sandbox.yaml`).
