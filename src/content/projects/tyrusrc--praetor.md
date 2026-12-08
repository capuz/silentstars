---
repo: "TyrusRC/praetor"
name: "praetor"
description: "Agentic pentest & red-team harness via Burp Suite MCP toolkit"
readmeQualityOk: true
url: "https://github.com/TyrusRC/praetor"
language: "Python"
languages: ["Python"]
languagePcts: [84]
topics: ["burpsuite", "claude-code", "claude-skills", "pentest", "pentest-tool", "pentesting", "web-security", "bugbounty-tool", "mcp-tools"]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-03T09:11:59Z"
lastCommitAt: "2026-12-08T13:44:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 88
undervaluedScore: 53
maintainers: ["TyrusRC"]
openGraphImageUrl: "https://opengraph.githubassets.com/a16d5c1ad265f64aad7c80bd59a9658545666d7de515c00b692db304994ba455/TyrusRC/praetor"
---

# Praetor

*Agentic pentest & red-team harness — web (Burp) + network/AD, one operator log.*

Praetor is an MCP server that turns Claude Code (or any MCP client) into an agentic pentester and red-teamer. Two co-equal lanes share one evidence model, one save-finding pipeline, and one operator log:

- **Web lane** — Burp Suite as the execution engine. Knowledge-driven probe engine, native vuln-class orchestrators, an exploit confirm→escalate pipeline, browser automation, and [vigil](https://github.com/TyrusRC/vigil) as the default DAST scanner. Every request routes through Burp.
- **Network lane** — nmap, impacket, netexec, responder, BloodHound, certipy, and offline cracking. MITRE ATT&CK–tagged operator log with loot chain-of-custody.

Supporter lanes (mobile, cloud, LLM/MCP security) plug into the same model. Both lanes forward into [Ghostwriter](https://github.com/GhostManager/Ghostwriter) as an optional reporting hub.

## Quick Start

```sh
git clone https://github.com/TyrusRC/praetor.git && cd praetor
./setup.sh                # builds extension, installs server, writes .mcp.json
./doctor.sh               # verify
```
