---
repo: "acoshift/grokwork"
name: "grokwork"
description: "Grok Work: Discord + web UI for Grok Build — @Grok to investigate, fix, and ship code on your machine"
readmeQualityOk: true
url: "https://github.com/acoshift/grokwork"
language: "Go"
languages: ["Go"]
languagePcts: [89]
topics: ["bot", "discord", "go", "grok", "xai"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-07-12T13:45:24Z"
lastCommitAt: "2026-12-23T10:45:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 82
undervaluedScore: 44
maintainers: ["acoshift"]
openGraphImageUrl: "https://opengraph.githubassets.com/25b7f1cde722987206c572a3f4d3bf0d574269c239c9d5d754b17842477bdc25/acoshift/grokwork"
---

# grokwork

**Grok Work** — Discord-first Grok workflow, with a full web ship surface.

Tag **@Grok** in Discord; a Go bot on **your machine** runs [Grok Build](https://x.ai) headless against local project code. Your team can investigate bugs and propose fixes without sitting at the desk.

```
Discord  @Grok fix payment timeout
    → bot on your machine
    → grok -p "..." --cwd /path/to/project --yolo
    → reply in a Discord thread (session resumes on follow-up)
```

## Prerequisites

- Go 1.27.4+
- `grok` installed and signed in (`grok login` or `XAI_API_KEY`)
- A Discord server you can add bots to
- This process running while the team uses it
- **Pre-ship review skill:** this repo vendors `.grok/skills/scrutinize/` (full procedure) and `.grok/skills/scrutinize-before-ship/` (gate). Shipping runs also inject a pre-ship scrutinize contract into the agent prompt for **every** mapped project. For non-grokwork projects, either install a host user skill (`~/.grok/skills/scrutinize/`, Claude: `~/.claude/skills/scrutinize/`) or copy the vendored skill into that project’s `.grok/skills/`. Extra skill dirs: `~/.grok/config.toml` → `[skills] paths = ["~/team-skills"]`.
