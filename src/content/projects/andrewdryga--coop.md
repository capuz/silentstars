---
repo: "AndrewDryga/coop"
name: "coop"
description: "Leverage full potential of coding agents without the risks. Run them in a sandbox with restricted networking, file access and secrets hidden. By Protectorate."
readmeQualityOk: true
url: "https://github.com/AndrewDryga/coop"
homepage: "http://coop.dryga.com/"
language: "Go"
languages: ["Go"]
languagePcts: [93]
topics: ["agent", "ai", "llm", "sanbox", "loops", "zed"]
stars: 100
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-06-13T18:41:55Z"
lastCommitAt: "2026-12-01T23:58:39Z"
lastReleaseAt: "2026-06-17T22:45:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 88
undervaluedScore: 30
maintainers: ["AndrewDryga"]
openGraphImageUrl: "https://opengraph.githubassets.com/21c8223cafa663fd1578c429b153b6dd9f7dfa4e573b792751d6358a3e7b6be3/AndrewDryga/coop"
---

Run Claude Code, Codex, Gemini CLI and Grok in a sandbox where they can't read your secrets, API keys or other projects. Then give them a task queue and let them work through it overnight.

A coding agent needs to edit files and run commands. On your computer, those same permissions let
it read your SSH keys, upload your code or delete the wrong folder, whether by mistake or because
a web page told it to.

co:op runs the agent in a box: a container with your project mounted inside and nothing else of
yours. Your home folder, SSH keys, cloud logins and other repos aren't in the box, and the box can
reach only your AI provider and the sites you approve. Inside those limits, the agent works without
asking you to approve each command.

```bash
cd ~/code/your-repo && coop claude
```

The [website](https://coop.dryga.com) shows how it works, and the
[docs](https://coop.dryga.com/docs.html) cover every feature.

## Why a box

Agents act on what they read in code, docs, issues and web pages, even when an attacker wrote it:
