---
repo: "JamCh01/agy-openviking"
name: "agy-openviking"
description: "OpenViking context, memory, skills, and MCP plugin for Google Antigravity CLI (agy), written in Rust."
readmeQualityOk: true
url: "https://github.com/JamCh01/agy-openviking"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [79, 20]
topics: ["antigravity", "mcp", "openviking", "rust"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 8
createdAt: "2026-11-20T19:01:28Z"
lastCommitAt: "2026-12-24T12:34:41Z"
lastReleaseAt: "2026-12-23T05:11:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 48
maintainers: ["JamCh01"]
openGraphImageUrl: "https://opengraph.githubassets.com/089fe46f87efc94276e94c9e097afc5800378875d1949629e13fe38688796a53/JamCh01/agy-openviking"
---

---

## Table of Contents

- [Background](#background)
- [Install](#install)
- [Usage and Configuration](#usage-and-configuration)
- [Architecture and Components](#architecture-and-components)
- [Compared with the Official Plugin](#compared-with-the-official-plugin)
- [Related Efforts](#related-efforts)
- [Maintainers and Contributing](#maintainers-and-contributing)
- [License](#license)

## Background

[OpenViking](https://github.com/volcengine/OpenViking) keeps an agent's memories, team documentation, reusable skills and compiled architecture rules in one virtual filesystem, `viking://`. Its content is tiered, so that an agent can read step by step: **L0 (abstract) -> L1 (overview) -> L2 (full body)**.

`agy-openviking` (`ov-agy`) connects OpenViking to Google Antigravity CLI (`agy`) through all five of agy's extension points: an **MCP server, lifecycle hooks, a subagent, skills and rules**. It is a single native Rust binary and needs **neither Node.js nor Python at run time**.
