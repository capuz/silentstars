---
repo: "terndotdev/tern"
name: "tern"
description: "Unofficial Rust + GPUI desktop client derived from the T3 Code source code"
originalDescription: "Unofficial Rust + GPUI desktop client derived from the T3 Code source code"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/terndotdev/tern"
language: "Rust"
languages: ["Rust"]
languagePcts: [99]
stars: 7
forks: 1
openIssues: 31
closedIssues: 128
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-30T00:26:16Z"
lastCommitAt: "2026-12-12T18:53:26Z"
status: "newborn"
tags: ["hidden_gem"]
healthScore: 96
undervaluedScore: 52
maintainers: ["ForAnything47", "opficdev"]
openGraphImageUrl: "https://opengraph.githubassets.com/e4799f899fa61c66439db6c656d9723ca66f35526781c37a01f9e919de0ab76e/terndotdev/tern"
---

# tern

A Rust + [GPUI](https://gpui.rs) desktop client for working with coding agents (Codex, Claude Code, etc.).

> tern is an **unofficial** derivative project based on the [T3 Code](https://github.com/pingdotgg/t3code) source code. It is not affiliated with, endorsed by, or jointly maintained with T3 Tools, Inc.

## Status

This is at the early skeleton stage. We will proceed in the following order.

1. Make the GPUI client connect to the upstream Node server, starting with the screens you use directly, such as the thread list, chat, and approvals.
2. Move the wire types shared by the client and server into `crates/protocol`.
3. Move server features one by one into `crates/server` to replace the Node server.

## Structure

Block width is the number of lines of code. Each thin line inside a file block is one actual line of code. Indentation and length also match that line exactly. The bottom right shows the commit and date the drawing was made from.
