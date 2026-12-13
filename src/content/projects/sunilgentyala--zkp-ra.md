---
repo: "sunilgentyala/ZKP-RA"
name: "ZKP-RA"
description: "ZKP-RA: Zero-Knowledge Proof Reasoning Anchors for mitigating memory poisoning in autonomous agentic DeFi — Groth16 zk-SNARKs, Circom circuits, on-chain Solidity verifier, Python agent guardian. 182ms proofs, 9.7x gas reduction vs zkML."
readmeQualityOk: true
url: "https://github.com/sunilgentyala/ZKP-RA"
homepage: "https://sunilgentyala.github.io/ZKP-RA/"
language: "JavaScript"
languages: ["JavaScript", "Solidity", "Python"]
languagePcts: [41, 23, 21]
topics: ["agentic-ai", "blockchain", "circom", "defi", "ethereum", "groth16", "llm-security", "memory-poisoning", "solidity", "zero-knowledge-proofs"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-06-05T06:30:12Z"
lastCommitAt: "2026-12-13T19:19:26Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 30
maintainers: ["sunilgentyala", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0a9a6288929c59d51bf35e7a43f8b7c303149affb45eca7a5e0a453c3a76560/sunilgentyala/ZKP-RA"
---

# ZKP-RA: Zero-Knowledge Proof Reasoning Anchors

**Mitigating Memory Poisoning in Autonomous Agentic DeFi**

---

## Overview

Autonomous LLM agents that execute high-value transactions in DeFi protocols face a class of attack that bypasses cryptographic key security entirely: an adversary corrupts the agent's long-term vector memory, RAG corpus, or oracle input stream, causing the agent to sign malicious transactions while believing it operates within safe parameters.

ZKP-RA addresses this by inserting a **Reasoning Anchor** into every agent-to-chain settlement path:

1. **State Commitment.** Before the agent starts reasoning, it commits a salted Poseidon hash of its context window $X_t$, state vector $S_t$ and oracle inputs $I_t$ to an on-chain contract. The salt $\rho$ is private:
$$H_t = \text{Poseidon}(H_{ctx},\, H_{state},\, H_{inp},\, \rho)$$
