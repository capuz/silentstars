---
repo: "alpacax/alpacon-cli"
name: "alpacon-cli"
description: "CLI tool for accessing and managing Alpacon workspaces and services."
readmeQualityOk: true
url: "https://github.com/alpacax/alpacon-cli"
homepage: "https://www.alpacax.com/alpacon/"
language: "Go"
languages: ["Go"]
languagePcts: [99]
topics: ["cli", "go", "golang", "alpacon", "command-line"]
stars: 13
forks: 2
openIssues: 57
closedIssues: 315
watchers: 3
contributors: 13
recentReleases: 0
createdAt: "2023-11-07T07:42:17Z"
lastCommitAt: "2026-12-14T08:42:08Z"
lastReleaseAt: "2024-03-15T07:23:02Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 71
maintainers: ["jisung-02", "junho226", "eunyoung-agent[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/59639eeab89a4c29f8da4b6407bf2bed20b9f3551c4e4627e486b78d66650bbf/alpacax/alpacon-cli"
---

# Alpacon CLI

`Alpacon CLI` is the command-line client for [Alpacon](https://alpacon.io), the AI-native PAM. With Alpacon, humans, AI agents, and CI/CD pipelines reach and operate your entire fleet through a single identity—and every command they run is judged at runtime, recorded, and bounded by a scoped work session. Three guarantees:

1. **A gate, not a credential.** After login, a **work session** is the first thing required—nothing reaches your servers without one. Sessions are scoped (servers, commands, time window).
2. **Damage containment.** Every command is judged at runtime against the session's scope. If a credential leaks or an AI client is compromised, what the attacker can do is bounded by the session, not by what the credential could touch on its own.
3. **One audit shape.** Everything inside a session is recorded—same timeline whether the actor is human, AI agent, or CI/CD pipeline.
