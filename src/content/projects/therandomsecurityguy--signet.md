---
repo: "therandomsecurityguy/signet"
name: "signet"
description: "The seal of approval for agents and skills: a graph-first semantic governance registry with signed, transparency-logged publication trust."
readmeQualityOk: true
url: "https://github.com/therandomsecurityguy/signet"
homepage: "https://github.com/therandomsecurityguy/signet#readme"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [90]
topics: ["agent-registry", "ai-agents", "governance", "mcp", "provenance", "signet", "sigstore", "supply-chain-security", "transparency-log", "typescript"]
stars: 231
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-11-14T03:08:20Z"
lastCommitAt: "2026-12-26T23:44:49Z"
lastReleaseAt: "2026-11-15T15:05:44Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 29
maintainers: ["therandomsecurityguy"]
openGraphImageUrl: "https://opengraph.githubassets.com/483a4d6c0ef2739bb25e869eec8015437492afd1b963b43a8c718f1adb3f22a6/therandomsecurityguy/signet"
---

# Signet

**The seal of approval for agents and skills.**

Signet is a graph-first **semantic governance system** for autonomous agents
and computational skills. It goes beyond cataloging: it governs **meaning,
release state, and evidence**, and makes every trusted publication
verifiable, replayable, and loadable by both humans and AI agents.

- **Durable identity, immutable releases.** Logical `AGENT` / `SKILL`
  identities are separated from immutable `AGENT_VERSION` /
  `SKILL_VERSION` snapshots with real lifecycle semantics
  (`draft → validated → published → certified`, plus `deprecated`,
  `revoked`, `archived`, and `rejected`).
- **Layered validation, not a single approval.** W3C SHACL graph-shape and
  policy validation, dual-ontology validation, advisory LLM analysis, and
  human review produce machine-readable evidence at every stage.
- **Cryptographic trust.** Publication envelopes are canonicalized as JSON
  (RFC 8785 JCS) and RDF (RDFC-1.0), signed with detached operational or
  semantic signatures, and verified against trusted keys, including native
  ML-DSA-65 PQC signatures.
