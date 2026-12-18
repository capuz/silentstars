---
repo: "Frozn0014/ferrocord"
name: "ferrocord"
description: "Vencord-style plugins for Discord Phoenix, Discord's native Rust client. Written in Rust."
readmeQualityOk: true
url: "https://github.com/Frozn0014/ferrocord"
language: "Rust"
languages: ["Rust"]
languagePcts: [98]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2026-12-11T19:53:33Z"
lastCommitAt: "2026-12-18T22:22:39Z"
lastReleaseAt: "2026-12-13T08:57:59Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 89
undervaluedScore: 35
maintainers: ["Frozn0014", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/be5457e595873f355102124b97b50e4bf003c11fd2cdb7e3aeeffc52e23fdc42/Frozn0014/ferrocord"
---

# Ferrocord

**Iron-clad plugins for Discord Phoenix.** Vencord-style plugins for Discord's new native Rust client, written in Rust.

## How it works

Discord Phoenix is a compiled native app with no JavaScript, DOM or React, so Vencord-style patching can't work on it. Ferrocord works at the network layer instead. It runs as a local HTTPS proxy on `127.0.0.1:47380` between Discord and Discord's servers, decrypts that traffic with a certificate authority created on your PC, and lets plugins pass, change or drop REST requests and gateway events.

- It works with Phoenix without knowing anything about the client's internals.
- It **can't add UI**: no new buttons, panels or themes. Plugins can only change traffic.
- Only Discord's own domains are decrypted. The CA is name-constrained to them, so it can't be used to sign certificates for any other site, and all other traffic is never touched.
