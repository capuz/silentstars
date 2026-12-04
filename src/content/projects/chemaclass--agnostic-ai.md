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
stars: 32
forks: 6
openIssues: 25
closedIssues: 1885
watchers: 0
contributors: 11
recentReleases: 0
createdAt: "2026-05-03T18:47:55Z"
lastCommitAt: "2026-12-04T04:40:54Z"
lastReleaseAt: "2026-05-14T20:15:22Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "funded"]
healthScore: 100
undervaluedScore: 48
maintainers: ["Chemaclass"]
openGraphImageUrl: "https://opengraph.githubassets.com/3163b896b3accb8af72a8dc5a885bc517b138f80f81cc17311e8d47c199a7b8e/Chemaclass/agnostic-ai"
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

On Unix, `sync --check` reports a changed output blocked by a hard link or another user's ownership. See [failed writes and hard links](https://agnostic-ai.org/docs/cli-reference/sync/#stops-leftovers-and-kept-files).
