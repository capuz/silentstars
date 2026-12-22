---
repo: "Agent-Threat-Rule/agent-threat-rules"
name: "agent-threat-rules"
description: "Open detection-rule standard for AI agent security threats — like Sigma, but for AI agents. Executable, testable rules for prompt injection, tool poisoning, context exfiltration and MCP attacks. Merged into open-source projects at Microsoft, Cisco, Gen Digital, MISP and FINOS. MIT-licensed."
readmeQualityOk: true
url: "https://github.com/Agent-Threat-Rule/agent-threat-rules"
homepage: "https://agentthreatrule.org"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
topics: ["agent-security", "ai-security", "llm-security", "mcp-security", "owasp", "prompt-injection", "sigma-rules", "threat-detection", "garak", "owasp-agentic"]
stars: 457
forks: 75
openIssues: 26
closedIssues: 30
watchers: 4
contributors: 19
recentReleases: 0
createdAt: "2026-03-09T07:48:38Z"
lastCommitAt: "2026-12-22T10:38:21Z"
lastReleaseAt: "2026-04-19T08:47:59Z"
status: "thriving"
tags: ["needs_contributors", "funded"]
healthScore: 89
undervaluedScore: 30
maintainers: ["eeee2345", "dc-tw", "edwardsungYuJui"]
openGraphImageUrl: "https://opengraph.githubassets.com/767271be35f6335dc1d4eafcadc5cff092eb76fe2035cc4f2a1c1c1d6e1bd1e3/Agent-Threat-Rule/agent-threat-rules"
fundingLinks: ["OPEN_COLLECTIVE:https://opencollective.com/agent-threat-rules"]
discussionCount: 7
---

# ATR — Agent Threat Rules

**Open detection rule format for AI agent security threats.**

AI Agent 威脅偵測規則的開放格式

> Interests: ATR's lead maintainer founded and controls PANGUARD AI, INC., which sells AI agent security products built on ATR. See [GOVERNANCE.md](https://github.com/Agent-Threat-Rule/agent-threat-rules/blob/HEAD/GOVERNANCE.md).

---

## Abstract

ATR (Agent Threat Rules) is an open detection rule format for AI agent security threats. Rules are written as YAML documents conforming to a versioned schema, identified by the public `ATR-YYYY-NNNNN` scheme, and evaluated by any conforming engine. The reference TypeScript engine and a Python wrapper ship in this repository under the MIT license. ATR is to AI-agent threat detection what [Sigma](https://github.com/SigmaHQ/sigma) is to SIEM detection and [YARA](https://github.com/VirusTotal/yara) is to malware signatures — a vendor-neutral, machine-readable, peer-reviewable rule format.
