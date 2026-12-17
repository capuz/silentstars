---
repo: "giselleevita/agent-security-gate"
name: "agent-security-gate"
description: "Block unsafe LLM agent tool calls before they run — OPA/Rego policy gate with approvals, DLP, and tamper-evident audit"
readmeQualityOk: true
url: "https://github.com/giselleevita/agent-security-gate"
homepage: "https://github.com/giselleevita/agent-security-gate/blob/main/docs/reviewer-hub.md"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["fastapi", "llm-security", "opa", "ai-security", "policy-as-code", "rego", "ai-agents", "prompt-injection"]
stars: 8
forks: 0
openIssues: 3
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2026-03-25T11:56:19Z"
lastCommitAt: "2026-12-17T11:24:35Z"
lastReleaseAt: "2026-09-24T14:02:33Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 63
maintainers: ["giselleevita", "codex", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/e30a56be6e2c01c4e2e26a0fffbf54ad79d78b46b532b76f4a7453dbf9a69da9/giselleevita/agent-security-gate"
---

# Agent Security Gate

**Auditable Policy Enforcement for LLM Agent Tool Calls**

ASG was developed after Giselle Evita Koch's bachelor's thesis,
[ToolShield: Prompt Injection Detection for Tool-Using LLM Agents](https://github.com/giselleevita/ToolShield).
ASG is a subsequent project, not the bachelor's thesis.

Agent Security Gate (ASG) checks proposed tool calls against rules written in Rego for Open Policy Agent (OPA). A policy can allow a call, deny it or require human approval. In strict mode, protected tool endpoints require a matching single-use grant.

[Run the local Qwen demo](https://github.com/giselleevita/agent-security-gate/blob/HEAD/docs/demo/local-model.md) · [Check framework compatibility](https://github.com/giselleevita/agent-security-gate/blob/HEAD/docs/interoperability.md)
