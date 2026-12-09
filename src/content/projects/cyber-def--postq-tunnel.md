---
repo: "Cyber-Def/postq-tunnel"
name: "postq-tunnel"
description: "A modern, highly secure, Quantum-Resistant reverse proxy designed to expose your local development and AI agents automation services to the internet."
readmeQualityOk: true
url: "https://github.com/Cyber-Def/postq-tunnel"
language: "Go"
languages: ["Go"]
languagePcts: [95]
stars: 14
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-03-03T21:29:22Z"
lastCommitAt: "2026-12-09T17:09:49Z"
lastReleaseAt: "2026-12-08T11:24:11Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 88
undervaluedScore: 43
maintainers: ["Cyber-Def", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b3dd683733133a8faa08da2b6a176da4795729d7067e186dc214664d97e7f4c/Cyber-Def/postq-tunnel"
---

# AI-ready PostQ-Tunnel

[Installation](https://github.com/Cyber-Def/postq-tunnel/blob/HEAD/docs/en/1_INSTALL.md) | [Architecture & Features](https://github.com/Cyber-Def/postq-tunnel/blob/HEAD/docs/en/2_FEATURES.md) | [Use Cases](https://github.com/Cyber-Def/postq-tunnel/blob/HEAD/docs/en/3_USECASES.md) | [Security](https://github.com/Cyber-Def/postq-tunnel/blob/HEAD/SECURITY.md)

`PostQ-Tunnel` is an **AI-ready, quantum-resistant HTTP/HTTPS reverse proxy** for exposing self-hosted LLM servers (**vLLM**, SGLang, llama.cpp, MLX-LM, Ollama), remote **MCP servers**, agent webhooks, and local dev apps to the internet. It compiles into two standalone Go binaries (`qtunnel` for the edge server and `qtun` for the client agent) with no Caddy, OpenSSH, or Python on the host. 

## Overview

The control channel between the agent and the server requires `X25519MLKEM768` over TLS 1.3 (Go 1.27+) without classical curve fallback or session ticket resumption (`SessionTicketsDisabled: true`). This protects recorded traffic against Store-Now-Decrypt-Later decryption and blocks active curve-downgrade attempts.
