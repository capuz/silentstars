---
repo: "mygrexit/claude-unraid-manager"
name: "claude-unraid-manager"
description: "Claude Code as an Unraid system manager"
readmeQualityOk: true
url: "https://github.com/mygrexit/claude-unraid-manager"
language: "Shell"
languages: ["Shell"]
languagePcts: [96]
stars: 6
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 3
recentReleases: 8
createdAt: "2026-10-13T21:50:21Z"
lastCommitAt: "2026-12-08T13:33:01Z"
lastReleaseAt: "2026-10-14T21:06:20Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 74
undervaluedScore: 60
maintainers: ["mygrexit", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/b7e20998a51d8f4fae8b75a44c25d6901bb4b994175c2a71041e4bc6e5058ac8/mygrexit/claude-unraid-manager"
---

# Claude Unraid Manager

[Claude Code](https://claude.com/claude-code) set up as an **Unraid
administrator**, not as a coding tool: an always-on container in which Claude
manages your containers, storage, VMs, plugins and configuration. It is meant
to ask you before it acts; how much of that holds depends on you keeping the
permission prompts on and reading them.

> ⚠️ **For experienced Unraid users only. Careful: this app can do serious
> damage to your server if you don't know what you're doing.** It gives an AI
> model root-equivalent access to your server through the Docker socket. The
> defaults are conservative and there are guard rails, but none of them is a
> security boundary, and you are the one approving what Claude runs. If you
> would not be comfortable doing the same work yourself on the Unraid command
> line, this is not for you. Read [Security Model](#security-model) and the
> [Disclaimer](#disclaimer) before installing, and keep backups.
