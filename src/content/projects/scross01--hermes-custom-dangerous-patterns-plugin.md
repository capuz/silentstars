---
repo: "scross01/hermes-custom-dangerous-patterns-plugin"
name: "hermes-custom-dangerous-patterns-plugin"
description: "A Hermes Agent plugin that adds custom dangerous command patterns to the built-in approval system. Define regex patterns in YAML to gate destructive CLI commands (cloud CLIs, deploys, database ops) behind an explicit allow/deny approval prompt."
readmeQualityOk: true
url: "https://github.com/scross01/hermes-custom-dangerous-patterns-plugin"
homepage: "https://github.com/scross01/hermes-custom-dangerous-patterns-plugin/wiki"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["hermes-agent", "hermes-plugin"]
stars: 7
forks: 4
openIssues: 4
closedIssues: 3
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-06-03T01:25:54Z"
lastCommitAt: "2026-12-22T20:13:58Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 56
maintainers: ["scross01", "teknium1"]
openGraphImageUrl: "https://opengraph.githubassets.com/c8926b04e3aa3c892ce3982529e151ba41d201925c8f2fc1644112c425eb08e6/scross01/hermes-custom-dangerous-patterns-plugin"
---

# Custom Dangerous Patterns plugin for Hermes Agent

A [Hermes Agent](https://github.com/NousResearch/hermes-agent) plugin that adds custom dangerous command patterns to Hermes's built-in approval system.

Version 0.6.0 · Requires Hermes Agent **>=0.21.4** and Python 3.11+.

> **⚠️ USE AT YOUR OWN RISK**
>
> This plugin is in **early development** and has not been rigorously tested
> across all Hermes environments, versions, or edge cases. There is **no
> guarantee** that all destructive commands will be caught or blocked. Pattern
> matching is best-effort — creative command obfuscation, shell expansions,
> piped commands, or edge cases in the approval flow may bypass detection.
> **Do not rely on this plugin as your sole safety net for critical operations.**

> **Upgrading from 0.5.x?** 0.6.0 makes the config directory the only supported
> configuration model. A legacy `custom-dangerous-patterns.yaml` is migrated
> automatically on first run and the original is kept as a `.migrated` backup
> — see [Upgrading from a single config file](#upgrading-from-a-single-config-file).
