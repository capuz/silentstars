---
repo: "PartnerIT-pl/partnerit"
name: "partnerit"
description: "Open-source guardrails for AI agents in IT operations. Agents work on your servers over SSH, RDP, VNC and web panels; you enter the passwords, watch live and approve risky commands after seeing their measured impact. Secrets are redacted, the agents build a knowledge base of your systems, and every step goes to a tamper-evident audit log."
readmeQualityOk: true
url: "https://github.com/PartnerIT-pl/partnerit"
language: "Rust"
languages: ["Rust"]
languagePcts: [69]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-10T22:34:20Z"
lastCommitAt: "2026-12-16T09:09:16Z"
lastReleaseAt: "2026-12-15T13:50:55Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 54
maintainers: ["NowakMateusz"]
openGraphImageUrl: "https://opengraph.githubassets.com/bfbdc448a9ce12934386b8f58fa492c692f1bbe57c37c310d32f55a4b94d8ce1/PartnerIT-pl/partnerit"
---

A desktop application in which AI coding agents that run in a terminal (Claude Code, GitHub Copilot CLI, Codex CLI,
OpenCode and Pi)
work on your servers in sessions you can see. You type the passwords, you approve the risky commands, and every step
goes into an audit log. Built for IT administrators and DevOps engineers: a desktop window, and an optional server
where the team signs in and a manager reads the audit, the incidents, the issues and the knowledge base.

## Install

PartnerIT has two parts. The *window* (package `partnerit`) is the interface. The *core* (`partnerit-core`) is the
program behind it that runs the terminals, the agents and the guards, on this computer or on a jumphost. The window
recommends the core and does not require it, because a window's cores can all be on other computers.
