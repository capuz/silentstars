---
repo: "Synapsium-Labs/ccrc-pwa"
name: "ccrc-pwa"
description: "The operating console for spec-driven development at fleet scale: a mobile-first PWA that views and drives a fleet of Claude Code sessions."
readmeQualityOk: true
url: "https://github.com/Synapsium-Labs/ccrc-pwa"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [89]
stars: 5
forks: 2
openIssues: 626
closedIssues: 846
watchers: 0
contributors: 9
recentReleases: 9
createdAt: "2026-08-24T00:45:42Z"
lastCommitAt: "2026-12-01T23:19:14Z"
lastReleaseAt: "2026-09-21T10:54:37Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 63
maintainers: ["0bLoM", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cef208e5e16cc11562131e97c4f262a090924eec6dc6792af7f4f0f655e5578/Synapsium-Labs/ccrc-pwa"
---

# Overlord

**The ultimate tool for an agentic solo developer.**
Self-hosted remote control for a fleet of Claude Code sessions.
Run it on your own box. Drive twenty agents from your phone.

> Claude Code runs in a terminal, on a box, in a tmux pane. That is fine for one session.
> It stops being fine at twenty — when you are away from the desk, when a session is
> blocked on a question you could answer in four seconds, and when the account it runs on
> hits its limit and the work has to move somewhere else.
>
> **Overlord is the console for that.** One installable web app, served by your own machine,
> that sees every session, answers their questions, and moves a running conversation
> between accounts without losing it.

Overlord was called ccrc until 2026-12. Its commands keep their names for now — `ccrc`, `ccd` and
`ccrc-api`, as this README types them — and gain new names in a later release, with the old names
kept working beside them.

## Why

The official claude.ai app cannot follow a session across an account swap. Overlord can — and
that is the feature the whole design is bent around.
