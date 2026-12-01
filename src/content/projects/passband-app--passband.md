---
repo: "passband-app/passband"
name: "passband"
description: "stop dealing with email"
readmeQualityOk: true
url: "https://github.com/passband-app/passband"
homepage: "https://passband.app"
language: "Rust"
languages: ["Rust", "Swift"]
languagePcts: [64, 32]
stars: 13
forks: 0
openIssues: 104
closedIssues: 120
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-07-08T06:27:10Z"
lastCommitAt: "2026-12-01T21:51:56Z"
lastReleaseAt: "2026-09-27T06:01:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 89
undervaluedScore: 51
maintainers: ["braelyn-ai", "passband-release[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c826fd55315edea7966b30d89d9b6522f6474c85536ec9707e2f9beb5ea8d87a/passband-app/passband"
---

# Passband

**Know what needs you.**

An email client for Mac and iPhone that reads every message as it arrives, pulls forward the few that need you, and files the rest. Open source, and built to run on your own box.

[**Self-host it**](#self-host-it) · [Agents](#your-agent-gets-an-mcp) · [How it works](#how-it-works) · [Security](#security) · [Docs](#docs) · [passband.app](https://passband.app)

---

Inbox zero every day was never realistic. Passband doesn't ask you to get there. Every email still arrives; Passband works out what each one means for you (a deadline, a package, a person waiting on a reply) and only interrupts you for the handful that actually need you.

It comes in two pieces: **`squelchd`**, a Rust daemon that syncs your mailbox, triages every message and serves the results, and **Passband**, the native app you read it in. The names come from radio: a squelch mutes everything below a threshold, and the passband is the band a filter lets through.
