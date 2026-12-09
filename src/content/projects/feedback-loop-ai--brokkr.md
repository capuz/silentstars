---
repo: "feedback-loop-ai/brokkr"
name: "brokkr"
description: "Deterministic delivery engine for autonomous multi-agent software delivery: an event-sourced phase state machine at the outermost layer, agent sessions as leaf effects."
readmeQualityOk: true
url: "https://github.com/feedback-loop-ai/brokkr"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
stars: 6
forks: 0
openIssues: 233
closedIssues: 290
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-08-21T20:27:43Z"
lastCommitAt: "2026-12-09T15:44:16Z"
lastReleaseAt: "2026-08-31T15:15:41Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 91
undervaluedScore: 47
maintainers: ["valentinyanakiev", "brokkr-release-bot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1342197582/c6b4d63d-7486-4b92-be89-cd2e731bb6a4"
---

Stop letting AI agents grade their own homework. Brokkr compiles your software delivery lifecycle, from accepted spec to production, into a checked state machine where agents and deterministic tools each own a step, and nothing verifies its own work.

- **Checked before a token is spent.** The compiler validates every step, pins the workflow, and checks that every outcome leads to a ruling or a safe stop, before any agent runs.
- **Your lifecycle outlives your model.** The [provider behind a step](https://github.com/feedback-loop-ai/brokkr/blob/HEAD/docs/guides/provider-adapters.md) is one line: swap Claude, Codex, Antigravity, Qoder, dsh or a local model, or chain one behind another as a fallback. The compiler refuses a provider a step is not allowed to trust.
- **Queue it and walk away.** A run [starts automatically](https://github.com/feedback-loop-ai/brokkr/blob/HEAD/docs/guides/dispatching.md) when your machine has the free RAM and cores it needs. Brokkr learns what each workflow needs from its own past runs.
