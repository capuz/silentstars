---
repo: "rossoctl/moca"
name: "moca"
description: "Run stateful AI coding agents on a dense, warm process-manager runtime — sessions resume exactly where they left off."
readmeQualityOk: true
url: "https://github.com/rossoctl/moca"
language: "TypeScript"
languages: ["TypeScript", "Go"]
languagePcts: [61, 21]
stars: 15
forks: 15
openIssues: 58
closedIssues: 395
watchers: 0
contributors: 19
recentReleases: 10
createdAt: "2026-06-17T02:22:27Z"
lastCommitAt: "2026-12-15T15:03:53Z"
lastReleaseAt: "2026-12-07T19:10:39Z"
status: "thriving"
tags: ["hidden_gem", "release_machine", "fork_magnet"]
healthScore: 97
undervaluedScore: 66
maintainers: ["webchang", "pdettori", "esnible"]
openGraphImageUrl: "https://opengraph.githubassets.com/9fbf7300cd10707d5523ce966befd3ebaae51991c08e56064e9539d99259d65c/rossoctl/moca"
discussionCount: 2
---

# moca

**Run AI coding agents' work away from where they run: in a sandbox service for the agent on your
laptop, or on a harness that runs the agent sessions themselves.**

Moca has two capabilities. Use either one on its own, or both together:

- **Sandbox service.** Your coding agent (Claude Code, OpenCode, Codex or IBM Bob) keeps running on
  your laptop. Every command it runs goes to a fresh, isolated VM on a shared service, working on a
  copy of your repository. You take the agent's work back as a patch. Your laptop's source files
  are untouched until you apply it, apart from the agent configuration `mocactl sbx up` writes.
- **Harness.** Moca runs the agent itself. A supervisor hands each connection to a pool of warm
  workers, sessions are durable in Redis and resume by id, and tools run in a remote sandbox (a
  container, or a Firecracker microVM per command). An orchestrator dispatches work over HTTP.

📖 **Documentation: [rossoctl.dev/moca](https://www.rossoctl.dev/moca/)**, built from
[`docs/`](https://github.com/rossoctl/moca/blob/HEAD/docs/index.md).
