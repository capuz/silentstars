---
repo: "funkadelic/claude-nomad"
name: "claude-nomad"
description: "Sync your full Claude Code setup across machines: skills, settings, and session history, with path remapping and per-host overrides"
readmeQualityOk: true
url: "https://github.com/funkadelic/claude-nomad"
homepage: "https://funkadelic.github.io/claude-nomad/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["claude", "claude-code", "claudecode", "anthropic", "cli", "config-sync", "developer-tools", "dotfiles", "dotfiles-management", "multi-machine"]
stars: 7
forks: 2
openIssues: 1
closedIssues: 22
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-14T01:09:41Z"
lastCommitAt: "2026-12-16T16:24:23Z"
lastReleaseAt: "2026-05-18T08:41:03Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 98
undervaluedScore: 65
maintainers: ["funkadelic", "dependabot[bot]", "funkadelic-release-bot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1238266709/f73a8f0a-099f-4a9e-a880-6e78d9f8daec"
---

# claude-nomad

**Your entire Claude Code setup, on every machine. History included, every push secret-scanned.**

Open Claude Code on a second machine and it is a blank slate: none of your custom skills, slash
commands, tuned settings, or past conversations. **claude-nomad** keeps all of it in sync through a
private Git repo you control. Run `nomad sync` on any machine and everything is there, conversations
included; it pulls in your latest config first, then publishes your local changes, so you never have
to remember which one to run first.

Dotfiles managers and rsync copy files. **claude-nomad** understands Claude Code's state, so your
session history survives different file paths and your secrets never ride along.

**Full documentation: <https://funkadelic.github.io/claude-nomad/>**
