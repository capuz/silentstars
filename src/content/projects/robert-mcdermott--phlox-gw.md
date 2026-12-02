---
repo: "robert-mcdermott/phlox-gw"
name: "phlox-gw"
description: "Enterprise grade LLM gateway for OpenAI, Anthropic, AWS Bedrock, Azure, Ollama, vLLM, and local model endpoints with auth, budgets, chargeback, guardrails, and observability."
readmeQualityOk: true
url: "https://github.com/robert-mcdermott/phlox-gw"
homepage: "https://robert-mcdermott.github.io/phlox-gw/"
language: "Go"
languages: ["Go"]
languagePcts: [81]
topics: ["llm-gateway"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 6
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-06-23T23:51:49Z"
lastCommitAt: "2026-12-01T23:54:56Z"
lastReleaseAt: "2026-07-11T05:28:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 48
maintainers: ["robert-mcdermott", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b7d6ea2f4131dc3a4188286457f5abd32b0686480831339b223bcaa976af478/robert-mcdermott/phlox-gw"
---

# Phlox-GW

Phlox-GW is a self-hosted enterprise LLM gateway. It gives administrators one place to
publish model routes, control who can use them, attach prices, enforce budgets and rate
limits, and report usage for chargeback.

Phlox-GW is a gateway and governance layer that sits between users, applications, local model runtimes, cloud LLM APIs, and AWS Bedrock.

## Download

### Recommended for macOS and Linux

Install the latest stable release into `$HOME/.local/bin`:

```bash
curl --proto '=https' --tlsv1.2 -fsSL \
  https://raw.githubusercontent.com/robert-mcdermott/phlox-gw/main/install.sh |
  sh
```

The installer detects the supported operating system and architecture, downloads the raw
release binary and `checksums.txt`, verifies SHA-256, and installs the executable as
`phlox-gw`. It does not use `sudo`, modify `PATH`, create application data, or start the
gateway.

To inspect the installer before running it:

```bash
curl --proto '=https' --tlsv1.2 -fsSLo install-phlox-gw.sh \
  https://raw.githubusercontent.com/robert-mcdermott/phlox-gw/main/install.sh

less install-phlox-gw.sh
sh install-phlox-gw.sh
```
