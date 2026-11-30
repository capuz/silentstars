---
repo: "Chemaclass/agnostic-ai"
name: "agnostic-ai"
description: "One source to rule them all: write agents, skills, rules, and hooks once, then sync them to your AI tools."
readmeQualityOk: true
url: "https://github.com/Chemaclass/agnostic-ai"
homepage: "https://agnostic-ai.org"
language: "Go"
languages: ["Go"]
languagePcts: [85]
topics: ["agentic-ai", "claude", "codex", "gemini", "agnostic-ai", "agents-md", "ai-agents", "claude-code", "cli", "copilot"]
stars: 31
forks: 6
openIssues: 13
closedIssues: 1781
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-05-03T18:47:55Z"
lastCommitAt: "2026-11-30T19:32:10Z"
lastReleaseAt: "2026-05-14T20:15:22Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 48
maintainers: ["Chemaclass", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/236958a0e81e47f4438afffcca3b9b7ed67e236104fee974f157f3a306866a39/Chemaclass/agnostic-ai"
fundingLinks: ["CUSTOM:https://chemaclass.com/sponsor"]
---

# agnostic-ai

Write project instructions once in Markdown and YAML. Run `agnostic-ai sync` to generate the files Claude Code, Codex, and your other tools read. Sync runs locally and needs no account.

[Why share your coding tool setup?](https://agnostic-ai.org/docs/why-agnostic-ai/)

## Quickstart

From your project root, with Node 18 or newer:

```bash
npm install -g agnostic-ai
agnostic-ai init
```

Select your tools. Accept the import offer to keep instructions from existing files such as `CLAUDE.md` and `AGENTS.md`. If the project already has `agnostic-ai.yaml`, run `agnostic-ai sync` directly.

`init` creates `.agnostic-ai/AGNOSTIC_AI.md`. Replace the placeholder comment with a project note, or add one below the imported instructions.

```markdown
Run the project tests before finishing a change.
```

Preview, write, and check the generated files.

```bash
agnostic-ai sync --plan
agnostic-ai sync
agnostic-ai sync --check
```
