---
repo: "mohdibrahimaiml/epi-recorder"
name: "epi-recorder"
description: "Decision records for AI agents. One sealed file per decision that your customer can verify offline."
readmeQualityOk: true
url: "https://github.com/mohdibrahimaiml/epi-recorder"
homepage: "https://epilabs.org/"
language: "HTML"
languages: ["HTML"]
languagePcts: [76]
topics: ["ai-agents", "ai-governance", "audit-trail", "decision-record", "evidence", "python", "ai-auditability", "ai-explainability", "ai-observability", "anthropic"]
stars: 29
forks: 5
openIssues: 4
closedIssues: 5
watchers: 0
contributors: 4
recentReleases: 2
createdAt: "2025-11-24T11:38:39Z"
lastCommitAt: "2026-12-04T19:57:25Z"
lastReleaseAt: "2026-09-22T21:44:52Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 62
maintainers: ["mohdibrahimaiml", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cad9eb1035340b2124acc61dd5a14229d37ad2422cca51c215d3bc5c9c6774c4/mohdibrahimaiml/epi-recorder"
discussionCount: 1
---

# Decision records for AI agents

### One sealed record per AI decision: what the model saw, what it decided and why, which model answered, and who approved it. Your customer can check it offline, without trusting you or us.

Record what an AI agent saw, decided, and why — inputs, tool calls, model version (OpenAI, Anthropic, LangChain, MCP), and human approvals. Go beyond internal AI observability logs: seal each decision into a signed `.epi` artifact (SHA-256, Ed25519, optional RFC 3161 timestamp) for independent [AI auditability](https://epilabs.org/ai-auditability/) and [explainability](https://epilabs.org/ai-explainability/) with no account or server.

```bash
pip install epi-recorder
epi demo --no-browser    # record → seal → verify, no API key
```

Release **v4.12.4** — [what changed](https://github.com/mohdibrahimaiml/epi-recorder/blob/main/CHANGELOG.md)

**[See a real decision record](https://epilabs.org/insurance/sample-claim-record)** ·
**[Interactive demo: Forge a log in 3s vs `.epi`](https://epilabs.org/forge-a-log/)** ·
[What a `.epi` is](#what-a-epi-file-is) ·
[Verify one](#verify-a-file-you-received) ·
[CLI](#cli) ·
[Docs](#docs)
