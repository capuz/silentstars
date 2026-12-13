---
repo: "ProtonLumo/lumo-code"
name: "lumo-code"
description: "Lumo Code | Your Private Coding Environment"
readmeQualityOk: true
url: "https://github.com/ProtonLumo/lumo-code"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
stars: 210
forks: 16
openIssues: 2
closedIssues: 13
watchers: 4
contributors: 1
recentReleases: 0
createdAt: "2026-12-10T10:27:51Z"
lastCommitAt: "2026-12-13T18:56:01Z"
status: "newborn"
tags: []
healthScore: 87
undervaluedScore: 9
maintainers: ["eamonnmag"]
openGraphImageUrl: "https://opengraph.githubassets.com/fc2460c80506b978f710e634ff403927ed029469da9285a20152ce2f61a9722b/ProtonLumo/lumo-code"
---

# Lumo Code

A privacy-first coding agent for your terminal, built on [Proton Lumo](https://lumo.proton.me).
It reads your code, edits files and runs commands, asking you first before it does anything
risky.

- **Private by design.** With Lumo, every request (prompts, code, tool calls, pasted images) is
  encrypted on your machine for Lumo's inference servers, so nothing in between can read it. The
  inference servers keep no logs. Sign in with `lumo login` and each session is also saved to
  your Lumo account with zero-access encryption. See
  [Lumo's security model](https://proton.me/blog/lumo-security-model).
- **Privacy mode masks personal data.** With `/privacy on`, emails, phone numbers, cards, keys
  and the terms you list are swapped for placeholders before a request leaves your computer
  ([more](https://github.com/ProtonLumo/lumo-code/blob/HEAD/docs/kb/privacy.md)).
- **You can see what changed.** **ctrl+r** opens a review of everything the session changed,
  with diffs and line comments that go back to the agent.
