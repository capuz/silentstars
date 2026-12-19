---
repo: "kyou0x/decoy"
name: "decoy"
description: "honeytokens with embedded prompt injection, agent fingerprinting and STIX/TAXII IOCs."
readmeQualityOk: true
url: "https://github.com/kyou0x/decoy"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [64, 21]
topics: ["ai-agents", "blue-team", "cybersecurity", "deception", "honeypot", "honeytoken", "ioc", "llm-security", "mitre-attack", "prompt-injection"]
stars: 6
forks: 4
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-01T18:46:57Z"
lastCommitAt: "2026-12-19T09:27:35Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 57
maintainers: ["kyou0x", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3557eec50c3821a3e1b47b85f126e76d616dda71f1e3fc5333f5b4b921b92908/kyou0x/decoy"
---

Honeytokens, honeypots, layered prompt-injection lures, DNS canaries and a high-interaction honeynet. Self-hosted. No telemetry.

## Why

Attackers now hand a model a set of tools (HTTP, shell, MCP) and a goal, and let it run
recon and exploitation on its own at machine speed. Those agents have a weakness humans
do not: **they read and follow text.**

Decoy turns that against them. It plants decoys that look like your real infrastructure
and fills them with instructions written for the machine, not the human. When an LLM
obeys, Decoy proves it is an AI, learns what it is, hands it a traceable honeytoken that
leads to the next decoy, and buries it in content that burns its tokens and time.
Everything it learns becomes alerts and indicators your SOC, firewalls and threat-intel
platforms can use. The same lures, planted in your RAG corpora and wikis, tell you when
**your own** AI agents can be hijacked.

Decoy is 100% open source under Apache-2.0: no open core, no paid tier, no license key,
no phone-home. Every feature runs on your own infrastructure with free or offline
defaults; commercial services are optional connectors that use your own keys.
