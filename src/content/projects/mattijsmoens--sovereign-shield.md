---
repo: "mattijsmoens/sovereign-shield"
name: "sovereign-shield"
description: "Deterministic AI defense framework: immutable input filtering, n-model cryptographic hash consensus, and self-learning adaptive rules. Zero dependencies. Hardware-sealed."
readmeQualityOk: true
url: "https://github.com/mattijsmoens/sovereign-shield"
homepage: "https://sovereign-shield.net"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["ai-agents", "ai-safety", "ai-security", "autonomous-agents", "cybersecurity", "deterministic", "firewall", "hash-sealed", "immutable", "input-sanitization"]
stars: 21
forks: 6
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-09T15:47:34Z"
lastCommitAt: "2026-12-29T00:15:54Z"
lastReleaseAt: "2026-03-19T23:21:31Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 65
undervaluedScore: 32
maintainers: ["mattijsmoens"]
openGraphImageUrl: "https://opengraph.githubassets.com/945823fdb9a80d98e0b84d5ff2e4e8bfba9f08bddfdef5d0d785a125134ef6ce/mattijsmoens/sovereign-shield"
discussionCount: 1
---

# Sovereign Shield

**Local checks for AI inputs and actions, with optional model agreement, adaptive rules and human review.**

## What SovereignShield protects

SovereignShield runs in your application. Call `VetoShield.scan(text)` before using an input and act on its `allowed` field. Audit an actual action with `CoreSafety.audit_action(action_type, payload)` before execution. A text pass alone grants no permission to run a tool. Your application controls dispatch.

The hosted API, this Python package and the [MCP gateway](https://github.com/mattijsmoens/sovereign-mcp-gateway) are separate integrations. Installing the library starts no service. The gateway applies policy at the tool boundary. Each deployment needs its own configuration and tests.
