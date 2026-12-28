---
repo: "vitosans/rail"
name: "rail"
description: "A modern terminal mail client for Gmail and Microsoft 365, with an MCP server for AI agents"
readmeQualityOk: true
url: "https://github.com/vitosans/rail"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 146
forks: 11
openIssues: 16
closedIssues: 87
watchers: 1
contributors: 6
recentReleases: 10
createdAt: "2026-10-11T05:24:16Z"
lastCommitAt: "2026-12-28T13:32:33Z"
lastReleaseAt: "2026-11-02T16:46:06Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 33
maintainers: ["vitosans", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0c903aad42230cf091b4c9d86fc35294b8324c488573e34c5494c98d2a94c24/vitosans/rail"
---

Rail is a terminal mail client for Gmail, Microsoft 365, and IMAP/SMTP, written in Rust.

It keeps a local copy of your mail in SQLite, synced by a small background daemon. Every list,
search and open is a local query, so the interface never waits on the network.

It is built for people who live in a terminal and want something in the spirit of mutt, with
threads, a unified inbox across accounts, readable HTML and a command palette. It also speaks MCP,
so an AI coding agent can help you set it up without ever seeing your secrets.

> **Rail is pre-1.0.** Account setup, background sync, search, reading mail, acting on threads
> (archive, trash, star, read, move) and writing mail (new messages, replies and forwards, with
> undo send, and drafts saved to the account's Drafts) work today for Gmail, Microsoft 365, and
> IMAP/SMTP accounts. Labels are Gmail's; on Microsoft 365 and IMAP `m` moves to a folder instead.
