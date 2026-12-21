---
repo: "highflame-ai/zeroid"
name: "zeroid"
description: "Highflame ZeroID: Autonomous Agent Identity Management System (AAIMS)"
readmeQualityOk: true
url: "https://github.com/highflame-ai/zeroid"
homepage: "https://highflame.com/"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["agent-authentication", "ai-agents", "authentication", "credentials", "golang", "identity", "jwt", "machine-identity", "mcp", "nhi"]
stars: 219
forks: 26
openIssues: 55
closedIssues: 96
watchers: 5
contributors: 14
recentReleases: 0
createdAt: "2026-03-17T10:10:32Z"
lastCommitAt: "2026-12-21T10:23:30Z"
lastReleaseAt: "2026-03-25T08:39:41Z"
status: "thriving"
tags: []
healthScore: 91
undervaluedScore: 33
maintainers: ["KunalJavelin", "rsharath", "saucam"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dafb2fe70cc9fe5b174f1c6ff2bd335d86c620e573d1fdd7f00acaf72d31290/highflame-ai/zeroid"
discussionCount: 1
---

Issue short-lived agent credentials · Delegate between agents · Attest · Revoke in real-time
    OAuth 2.1 &middot; WIMSE/SPIFFE &middot; RFC 8693 delegation &middot; Developer SDKs

---

## The Problem

When an AI agent takes an action, commits code, calls an API, or modifies a record, the question every security and compliance team asks is:

> *"Which agent did this, acting on whose authority, with what permissions?"*

Today's agents often answer this question badly—or not at all. They impersonate users via shared service accounts, creating no auditable distinction between the human who authorized the action and the agent that executed it. OAuth/OIDC tokens weren't designed for agents that spawn sub-agents, operate without humans in the loop, or need their delegation chains verified across a multi-step workflow.
