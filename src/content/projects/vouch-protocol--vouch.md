---
repo: "vouch-protocol/vouch"
name: "vouch"
description: "Vouch Protocol: verifiable identity and signed permissions for AI agents, MCP tools and robots. See which agent did what, and who allowed it. An open standard with one core and SDKs for Python, TypeScript, Go, Rust, C++, .NET, Java and Swift."
readmeQualityOk: true
url: "https://github.com/vouch-protocol/vouch"
homepage: "https://vouch-protocol.org"
language: "Python"
languages: ["Python", "Rust"]
languagePcts: [39, 20]
topics: ["agent-identity", "agent-security", "ai-agents", "ai-security", "authorization", "data-integrity", "decentralized-identity", "delegation", "did", "ed25519"]
stars: 31
forks: 17
openIssues: 4
closedIssues: 48
watchers: 2
contributors: 16
recentReleases: 6
createdAt: "2025-11-30T15:09:55Z"
lastCommitAt: "2026-12-27T15:21:41Z"
lastReleaseAt: "2026-12-22T04:29:46Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "funded", "release_machine", "fork_magnet"]
healthScore: 98
undervaluedScore: 73
maintainers: ["rampyg", "github-actions[bot]", "ff66ccff"]
openGraphImageUrl: "https://opengraph.githubassets.com/b5f37650a0fe34d636964712481cb7490f909c4129e1ac6e25cfa35855ead13b/vouch-protocol/vouch"
fundingLinks: ["CUSTOM:https://floss.fund"]
discussionCount: 3
---

# Vouch Protocol™

---

## Quick Start

```bash
# Install (Linux and macOS). On Windows, use: pip install vouch-protocol
curl -fsSL https://vouch-protocol.org/install.sh | sh

# Run vouch with no arguments and pick what you want to do
vouch
```

Prefer to do it by hand? It is three commands:

```bash
pip install vouch-protocol

# One command to configure SSH signing + Vouch Protocol branding
vouch git init

# All future commits are now signed. GitHub shows ✅ Verified once the signing key
# is uploaded to your account (the command does it with the gh CLI when you have
# it, otherwise it opens the page and shows the key to paste)
git commit -m "Secure commit"
```

Setting up an agent instead of git signing? `vouch onboard --quick` makes a working identity, a `vouch-policy.json`, a verifier and a heartbeat setup in one command.
