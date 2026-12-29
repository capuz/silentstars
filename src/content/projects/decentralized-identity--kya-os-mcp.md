---
repo: "decentralized-identity/kya-os-mcp"
name: "kya-os-mcp"
description: "KYA-OS MCP protocol reference implementation — delegation, proof generation, session lifecycle, and cryptographic identity for the Model Context Protocol"
readmeQualityOk: true
url: "https://github.com/decentralized-identity/kya-os-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["wg-ag"]
stars: 36
forks: 16
openIssues: 6
closedIssues: 19
watchers: 5
contributors: 40
recentReleases: 1
createdAt: "2026-03-10T19:06:33Z"
lastCommitAt: "2026-12-29T22:53:39Z"
lastReleaseAt: "2026-10-08T17:45:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 94
undervaluedScore: 52
maintainers: ["H0BB5", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/fe7f02a8e75fbe89a4f18c9494fdfc233e6be91ee568de90b232378e6063c63e/decentralized-identity/kya-os-mcp"
---

---

## What KYA-OS is

**KYA-OS** (Know Your Agent Operating System) is an identity, authority, and accountability layer that other agent-facing protocols adopt, so that any time an agent acts you can verify *who* called (agent identity), *under what authority* (delegation chain rooted at a Responsible Party, plus consent where required), and *what they did* (signed proofs composing into audit trails).

The shape of the contribution is roughly analogous to TLS. TLS is not a transport, it is a security layer that transports adopt. KYA-OS is not a transport or a runtime, it is an identity and accountability layer that host protocols embed.

Three jobs, six primitives:
