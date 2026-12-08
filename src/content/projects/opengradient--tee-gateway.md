---
repo: "OpenGradient/tee-gateway"
name: "tee-gateway"
description: "TEE-secured inference node for 3rd-party LLM inference requests"
readmeQualityOk: true
url: "https://github.com/OpenGradient/tee-gateway"
language: "Python"
languages: ["Python"]
languagePcts: [97]
stars: 18
forks: 5
openIssues: 3
closedIssues: 9
watchers: 0
contributors: 9
recentReleases: 0
createdAt: "2025-12-11T19:57:45Z"
lastCommitAt: "2026-12-08T18:01:16Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 91
undervaluedScore: 63
maintainers: ["adambalogh", "dixitaniket", "0xadvait"]
openGraphImageUrl: "https://opengraph.githubassets.com/c01a9ef7c9e99d462d199b6c7f02a0aea9a2aebd9c87a9a89409b2ce3de59b74/OpenGradient/tee-gateway"
---

# OpenGradient TEE-gateway

A secure LLM routing service designed to run within AWS Nitro Enclave TEE (Trusted Execution Environment). Provides cryptographically verifiable LLM responses with remote attestation, enabling clients to prove that responses were generated inside a trusted enclave and were not tampered with.

## Why TEE for LLM Requests?

When using third-party LLM providers, you typically must trust:
1. The routing service operator isn't modifying your requests/responses
2. Responses actually came from the claimed LLM provider
3. Your requests weren't logged or intercepted

The gateway solves this by running inside a hardware-isolated Nitro Enclave where:
- Every response is **cryptographically signed** with a key generated inside the enclave
- The signing key is bound to **remote attestation** proving the enclave's code integrity
- Clients can **verify signatures** to ensure responses weren't tampered with
