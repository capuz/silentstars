---
repo: "Lelu-ai/lelu"
name: "lelu"
description: "Open source authorization engine for AI agents. Confidence-aware gating · Human-in-the-loop review · Policy-as-code · Full audit trail"
readmeQualityOk: true
url: "https://github.com/Lelu-ai/lelu"
homepage: "https://lelu-ai.com/"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [45, 42]
topics: ["ai", "ai-agents", "authorization", "token", "agent-security", "ai-guardrails", "guardrails", "langchain", "llm-security", "open-source"]
stars: 96
forks: 26
openIssues: 56
closedIssues: 71
watchers: 1
contributors: 24
recentReleases: 5
createdAt: "2026-03-06T13:44:12Z"
lastCommitAt: "2026-12-07T10:29:00Z"
lastReleaseAt: "2026-11-12T12:48:49Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded", "release_machine"]
healthScore: 91
undervaluedScore: 44
maintainers: ["Abenezer0923", "lelu-auth", "KunjMaheshwari"]
openGraphImageUrl: "https://opengraph.githubassets.com/f30e13e7b2ee91670fbf450316e6b5dd7d175e61961068e1a0967b0bcb11f6ba/Lelu-ai/lelu"
fundingLinks: ["GITHUB:https://github.com/Abenezer0923"]
discussionCount: 1
---

Every action checked. Every decision logged. Humans in the loop when it matters.

---

https://github.com/user-attachments/assets/f9dfae5e-48b6-4731-a457-dabf8464ad86

## What is Lelu?

**Lelu is an open-source authorization engine that sits between your AI agent and the real world.** Before the agent acts (issuing a refund, sending an email, deleting a record) it asks Lelu, and gets one of four decisions:

- ✅ **`allow`**: the action runs
- ⛔ **`deny`**: blocked, with a reason
- 🙋 **`human_review`**: the agent pauses until a person approves
- 🧪 **`compute`**: redirected to a safer alternative or sandbox

It's one HTTP call from any language or framework, every decision is written to a signed, hash-chained audit log, and the engine runs on your own machine or infrastructure.

Lelu sits next to your policy engine, not in place of it. OPA, Cedar and your identity provider decide who may do what; Lelu adds a human-approval step bound to the exact call that was reviewed, the audit record, and advisory signals (a prompt-injection screen, confidence gating, anomaly scoring) that can only make a decision stricter.
