---
repo: "astahmer/NOTREcode"
name: "NOTREcode"
description: "NOTREcode: everything is a plugin, built on typed operations and swappable UI slots"
readmeQualityOk: true
url: "https://github.com/astahmer/NOTREcode"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
stars: 9
forks: 9
openIssues: 5
closedIssues: 14
watchers: 0
contributors: 12
recentReleases: 4
createdAt: "2026-11-24T09:11:17Z"
lastCommitAt: "2026-12-25T03:51:44Z"
lastReleaseAt: "2026-12-13T07:05:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 93
undervaluedScore: 70
maintainers: ["astahmer"]
openGraphImageUrl: "https://opengraph.githubassets.com/69eec0990d6de3dc9468fb61b89b4ebe368230bc3c7be333e918603e3747d367/astahmer/NOTREcode"
---

# NOTREcode

A coding-agent harness where every part is a plugin you can replace.

NOTREcode runs Claude Code, Codex, OpenCode and its own agent loop in threads you open from the terminal, the browser,
your phone or a TUI. The agent loop, storage, the CLI and every panel of the web UI are plugins on the same public API
as the ones you write.

## Install

macOS or Linux. The installer checks the release's `SHA256SUMS`, puts `notre` in `~/.local/bin`, never uses sudo and never
edits your shell profile.

```sh
curl -fsSL https://pub-03b1bc87d4bf4953be2823797a4755e0.r2.dev/cli/install.sh | sh
```

Windows: [docs/start/windows.md](https://github.com/astahmer/NOTREcode/blob/HEAD/docs/start/windows.md).

## First run

```sh
notre setup      # guided: trust the project, connect an account, pick a model
notre serve      # the web UI and the server your other devices connect to
notre --help     # everyday commands; `notre --help --all` lists every one
```
