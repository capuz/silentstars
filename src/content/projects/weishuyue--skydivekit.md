---
repo: "weishuyue/SkydiveKit"
name: "SkydiveKit"
description: "An independent open-source experiment inspired by OpenAI Skydive. Rust + Tauri computer use, interruptible actions, stale-screen checks and a zero-key playground."
readmeQualityOk: true
url: "https://github.com/weishuyue/SkydiveKit"
homepage: "https://weishuyue.github.io/SkydiveKit/"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [49, 27]
topics: ["computer-use", "computer-use-agent", "desktop-automation", "human-in-the-loop", "ollama", "openai", "rust", "skydive", "tauri", "vision-language-model"]
stars: 7
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 2
createdAt: "2026-12-15T13:53:51Z"
lastCommitAt: "2026-12-15T17:04:25Z"
lastReleaseAt: "2026-12-15T16:39:49Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 33
maintainers: ["weishuyue"]
openGraphImageUrl: "https://opengraph.githubassets.com/9e7169e01f60fa0189ea6cfba656a9b6b9a8b1f19ccba42323113b1612bce7ac/weishuyue/SkydiveKit"
---

**Would you still approve a click if the window changed while you were reading the prompt?** SkydiveKit lets you break an approval on purpose, inspect what happened, and try the same idea on a Windows app with Rust and Tauri.

## Break an approval in 20 seconds

1. [Run the example](https://weishuyue.github.io/SkydiveKit/?demo=review). The agent drafts a reply to **Maya** and waits.
2. Select **Switch recipient to test**. Now you're looking at **Noah**.
3. Select **Approve send**. The old approval fails. No message leaves the simulated inbox.
4. Choose **Review original again** to inspect the draft. **Replay** shows the run without repeating its side effects. **Export JSON** gives you the trace and inbox snapshots.

Try `Search invoice`, `Reply to Maya: Looks great!` or `归档简报`. Interrupt a running command with Esc or another instruction. For offline use, [download the source ZIP](https://github.com/weishuyue/SkydiveKit/archive/refs/heads/main.zip), extract it and open [playground/index.html](https://github.com/weishuyue/SkydiveKit/blob/HEAD/playground/index.html). No account, API key or build step.
