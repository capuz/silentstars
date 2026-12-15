---
repo: "ysb3996-blip/oops"
name: "oops"
description: "Copy the last shell command and its output to the clipboard as a paste-ready block, or let Claude Code read it"
readmeQualityOk: true
url: "https://github.com/ysb3996-blip/oops"
homepage: "https://rubygems.org/gems/oops-cli"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [91]
topics: ["bash", "cli", "clipboard", "developer-tools", "ruby", "shell", "terminal", "zsh", "fish", "homebrew"]
stars: 11
forks: 14
openIssues: 19
closedIssues: 31
watchers: 0
contributors: 13
recentReleases: 10
createdAt: "2026-10-28T12:46:58Z"
lastCommitAt: "2026-12-15T15:09:19Z"
lastReleaseAt: "2026-11-23T05:34:05Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 92
undervaluedScore: 70
maintainers: ["ysb3996-blip", "jdotc1", "allcontributors[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1437075568/e303d2df-eacc-4046-bf25-eb4c8a72a4a5"
discussionCount: 7
---

# oops

English | [日本語](https://github.com/ysb3996-blip/oops/blob/HEAD/README.ja.md)

Copy the last shell command and its output to the clipboard, ready to paste. Or ask Claude Code why it failed: it reads the same record itself.

![Demo: a test fails, oops copies the command and its output, a comment line and pbpaste show what is on the clipboard; then cat .env, oops, and the API key is shown as [secret]](docs/demo.gif)

> **Using Claude Code?** Install the plugin with `/plugin install oops --marketplace ysb3996-blip/oops`, then ask "why did that fail?". Claude reads the failed command and its output itself, with secrets masked, so you neither paste it nor have Claude run it again. See [With AI coding agents](#with-ai-coding-agents).

You ran a command and it failed. You want to show it to a chat assistant, a teammate on Slack, or a GitHub issue. Normally that means dragging to select the output, copying, pasting, and adding the code fences yourself. With oops it is two steps:

1. Type `oops` (or `oops err` for the last failed command).
2. Paste with Cmd-V.
