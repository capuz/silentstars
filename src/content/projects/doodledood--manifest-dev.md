---
repo: "doodledood/manifest-dev"
name: "manifest-dev"
description: "Skills for agentic coding CLIs: output you can ship with minimal review, on work you can tell was worth doing."
readmeQualityOk: true
url: "https://github.com/doodledood/manifest-dev"
homepage: "https://doodledood.github.io/manifest-dev/"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [42, 42]
topics: ["agentic-coding", "ai-agents", "claude", "claude-code", "claude-code-plugin", "codex", "loop-engineering", "opencode", "pi"]
stars: 80
forks: 10
openIssues: 4
closedIssues: 74
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-01-27T17:17:19Z"
lastCommitAt: "2026-12-28T07:58:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 48
maintainers: ["doodledood"]
openGraphImageUrl: "https://opengraph.githubassets.com/2b167b23e0af50152096061a6f40162fedd4901806f42e233396ac7bae8df386/doodledood/manifest-dev"
---

# manifest-dev

Hand your agent a task. Get back work you can trust.

manifest-dev is a set of free, open-source skills for coding agents. With it, your agent works out what you mean, writes down what done means, and requires evidence that the intended result and current checks hold. Use one skill, finish a defined task, or assign a project outcome while keeping the decisions you care about.

**[See it explained →](https://doodledood.github.io/manifest-dev/)** — the available paths, one scene at a time.

## Install

Claude Code is the primary target. Inside a Claude Code session, run:

```text
/plugin marketplace add doodledood/manifest-dev
/plugin install manifest-dev@manifest-dev
```

Codex, Pi, OpenCode, and Cursor (and with it Grok Bot) install it too ([other CLIs](#other-clis)). Every skill also works on its own: `npx skills add doodledood/manifest-dev --skill figure-out` installs just one.

## Start with one real question

In the repository you want to work on:

```text
/figure-out why do half my background jobs silently stall?
```
