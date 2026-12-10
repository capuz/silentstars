---
repo: "anton-abyzov/specwithcode"
name: "specwithcode"
description: "Persi: One SI for all your work. Runs Claude Code, Codex and Copilot as one team on your own machines, with a coordinator per project and review by another model family. Open source, MIT."
readmeQualityOk: true
url: "https://github.com/anton-abyzov/specwithcode"
homepage: "https://persi.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["ai-coding-agents", "claude-code", "codex", "coding-agents", "github-copilot", "macos", "agentic-coding", "ai-agents", "cursor", "developer-tools"]
stars: 30
forks: 9
openIssues: 7
closedIssues: 10
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-26T15:58:05Z"
lastCommitAt: "2026-12-10T18:46:04Z"
lastReleaseAt: "2026-10-27T06:27:24Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 49
maintainers: ["anton-abyzov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1434606433/12528b07-5079-477c-b93d-5eb93babff77"
discussionCount: 1
---

```sh
curl -fsSL https://specwithcode.com/install.sh | bash
```

## What it does

The pictures on this page are headless captures of the released 1.1.28 app running a demonstration project, cropped and scaled and not otherwise edited. The command line has no picture yet; a recording waits for the release that has these commands.

### More artifacts from the same run

### The command line

The `thread`, `worktree`, `routine` and `agent-context` commands in this section are on `main` and ship in the release after 1.1.28. The 1.1.28 CLI does not have these commands yet.

`specwithcode` starts, messages, reads and waits on threads from a shell, creates app-owned worktrees and manages routines. Each command calls the same tool an agent inside the app calls, so a script, a CI job or an outside agent works under the same limits. It is also the operations tool: safe reads of the live database, one gate for heavy checks per machine, machine joins and team rules. The [SpecWeave](https://github.com/anton-abyzov/specweave) CLI covers the spec-to-ship steps.
