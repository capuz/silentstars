---
repo: "agentic-research/cloister"
name: "cloister"
description: "Workerd-based hypervisor with a declarative Cap'n Proto manifest. Substrate-level identity, audit, and per-bundle credential scoping. Today's primary application: hosting MCP servers behind one HTTP face."
readmeQualityOk: true
url: "https://github.com/agentic-research/cloister"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [64, 30]
topics: ["capnproto", "cloudflare-workers", "durable-objects", "gateway", "hypervisor", "mcp", "model-context-protocol", "rust", "typescript", "workerd"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 4
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-28T05:11:16Z"
lastCommitAt: "2027-01-01T10:42:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 56
maintainers: ["jamestexas"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee1e477f08151aef8e63ea4ce88889aa8497918deb27ce22fcf8493d04638380/agentic-research/cloister"
---

# cloister

Cloister makes the services you run reach only what you said they may.

You declare the services in one file, `cluster.toml`: the ports each one
opens, which of them may call which, and where each runs. The `cloister`
command then does three things with it:

- It writes the files each place reads to run them: a Docker Compose file,
  Kubernetes manifests with `NetworkPolicies` that admit each declared call, and
  a launch plan for each microVM.
- It checks what you already deploy against the file: a Terraform plan,
  wrangler configs, or the Kubernetes manifests you render.
- It runs a coding agent (Claude Code or Codex) that the kernel confines to
  the repositories you name. The agent reaches its model provider only
  through cloister, which can hold the API key for it.

Cloister is also a gateway, a Worker that runs under `workerd` and on
Cloudflare Workers. It serves your MCP tools at one endpoint and keeps API
keys in a vault. It refuses a call to either unless the call is signed with a
certificate from the authority the gateway trusts.
