---
repo: "AmazingCarbon/karambit"
name: "karambit"
description: "Local-first secrets manager for you and your AI coding agents. Secure Enclave + Touch ID, macOS. Alpha."
readmeQualityOk: true
url: "https://github.com/AmazingCarbon/karambit"
language: "Rust"
languages: ["Rust"]
languagePcts: [81]
topics: ["ai-agents", "cli", "macos", "rust", "secrets-manager", "secure-enclave", "security", "touch-id"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-10-28T19:38:08Z"
lastCommitAt: "2026-12-12T18:55:51Z"
lastReleaseAt: "2026-10-28T20:21:34Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 42
maintainers: ["c4rb0nx1"]
openGraphImageUrl: "https://opengraph.githubassets.com/398bcd797b3cfef4f4efab6c8d06321825bec059d36dc60d831e2b999903ac66/AmazingCarbon/karambit"
---

Karambit is alpha software, not independently audited, and macOS only for now.

Karambit is a local-first secrets management layer for you and your AI coding agents. Keep your
secrets in one encrypted vault on your machine, rather than scattered across chat messages, notes
and project files. Manage who can use each secret, grant temporary access, and revoke access from
one place.

You get a CLI (`karambit`) and a desktop app. No cloud service, no account.

Agents can use secrets without you pasting the values into their prompts. Karambit passes a secret
to the program it starts and redacts supported matches from that program's stdout and stderr.
Any agent that can run shell commands can use the CLI. See [Security and limits](#security-and-limits)
for what this protects and what it does not.

> **Read this first.** A program that `karambit run` starts gets the secret value in its environment.
> That program can read, copy or send the value. Redaction does not make the program safe.
> Blocking an agent stops new requests. It cannot take back a secret that a program already has.
