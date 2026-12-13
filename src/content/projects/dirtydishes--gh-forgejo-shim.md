---
repo: "dirtydishes/gh-forgejo-shim"
name: "gh-forgejo-shim"
description: "Brings pull request panels, CI status and merge buttons to Forgejo in Codex, Claude, ChatGPT and other tools built on gh. It answers GitHub's API from Forgejo, on your machine or on the forge."
readmeQualityOk: true
url: "https://github.com/dirtydishes/gh-forgejo-shim"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
topics: ["ai-coding-tools", "codex-app", "developer-tools", "forgejo", "gh-cli", "github-cli", "pull-requests", "self-hosted-git", "shim", "chatgpt"]
stars: 10
forks: 1
openIssues: 121
closedIssues: 52
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-05-31T06:34:11Z"
lastCommitAt: "2026-12-13T18:14:35Z"
lastReleaseAt: "2026-12-02T02:11:41Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 84
undervaluedScore: 50
maintainers: ["dirtydishes", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/62e94d6dd9c516bed8f64aacceb4a5ea1a556172963bafdc114c0d6da28019bd/dirtydishes/gh-forgejo-shim"
---

# gh-forgejo-shim

> **Beta.** The shim covers the `gh` calls ChatGPT desktop, Codex and Claude make for day-to-day
> pull request work. A few less common commands aren't covered yet; [Known gaps](#known-gaps) lists
> them. If something breaks, please
> [open an issue](https://github.com/dirtydishes/gh-forgejo-shim/issues/new). Say which app you
> were using and which action you were attempting, and paste the output of `gfj doctor`. To show us
> the exact commands, turn on [tracing](#codex-probe-diagnostics) and attach the trace, but read it
> first: redaction hides most credentials, not every form. [Rollback](#rollback) removes only the
> shim's own files.

Open a Forgejo repository in Codex, in the ChatGPT desktop app, and its pull requests work as they
do on GitHub. The shim answers the GitHub CLI (`gh`) calls these apps make with data from your Forgejo
server, and leaves your GitHub repositories to the real `gh`.

## What works

In a Forgejo repository, Codex in ChatGPT desktop gives you:
