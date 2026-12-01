---
repo: "crowdin/skills"
name: "skills"
description: "Agent Skills to help developers using AI agents with Crowdin"
readmeQualityOk: true
url: "https://github.com/crowdin/skills"
language: "Shell"
languages: ["Shell"]
languagePcts: [79]
topics: ["agent-skills", "ai", "claude", "cursor", "skills", "gemini-cli-extension"]
stars: 10
forks: 5
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 9
recentReleases: 6
createdAt: "2026-02-20T10:03:55Z"
lastCommitAt: "2026-12-01T12:00:14Z"
lastReleaseAt: "2026-11-19T10:39:29Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 68
maintainers: ["andrii-bodnar", "nazarii-makar", "serhii-savchenko"]
openGraphImageUrl: "https://opengraph.githubassets.com/2353680bafac39d29af7006ac45162d8c65922e035a8eb8771f30ae44516a5d6/crowdin/skills"
---

# Crowdin Skills

This repository contains Agent Skills for [Crowdin](https://crowdin.com), an AI-powered localization platform for teams and businesses.

## What are Agent Skills?

Skills are reusable capabilities for AI coding agents. They provide procedural knowledge and best practices that help AI agents implement features correctly and efficiently.

## Installation

Install all Crowdin skills with a single command:

```bash
npx skills add crowdin/skills
```

This gives your AI coding agent access to comprehensive Crowdin knowledge including best practices, common pitfalls, and configuration patterns.

### Claude Code Plugin

Alternatively, install the skills as a [Claude Code plugin](https://code.claude.com/docs/en/discover-plugins). In Claude Code, run:

```
/plugin marketplace add crowdin/skills
/plugin install crowdin@crowdin-skills
```

All skills load automatically. Every commit to `main` is a new plugin version, so newly added skills reach you as soon as the plugin updates. Turn on auto-update once (run `/plugin`, open the **Marketplaces** tab, select `crowdin-skills`, choose **Enable auto-update**), or update by hand:
