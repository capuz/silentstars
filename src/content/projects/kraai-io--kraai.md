---
repo: "kraai-io/kraai"
name: "kraai"
description: "Lightweight, cost efficient AI agent harness."
readmeQualityOk: true
url: "https://github.com/kraai-io/kraai"
language: "Rust"
languages: ["Rust"]
languagePcts: [95]
topics: ["ai-agents", "llm", "nix", "nushell", "rust", "sandbox", "terminal", "harness"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2025-11-28T22:13:28Z"
lastCommitAt: "2026-12-18T05:25:00Z"
lastReleaseAt: "2026-11-29T13:12:02Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 79
maintainers: ["ominit", "dependabot[bot]", "alextyhwang"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d9f28fb48bb10c4dd97b620413609eb2dd5a96f98800b602c8c01b41b10fae5/kraai-io/kraai"
---

Kraai is a lightweight, cost-efficient AI agent harness.

It gets there with a short system prompt, a few tools, and intentional context
management, not with tricks that make the model worse.

---

Current priorities, in order:

1. **Efficiency.** Big wins so far.
   - Nushell scripts. One script can search a repo, filter the matches, and
     edit a file, where other agents need several tool calls.
   - Open files. A file the model is working on stays in context as one copy
     that Kraai re-reads from disk, instead of a new snapshot after every edit.
2. **Features.** Catching up.
   - MCP servers, including OAuth sign-in.
   - Agent Client Protocol, so ACP editors can use Kraai as their agent.
   - Skills, web search, and image input.
3. **Safety.** Solid base.
   - Every script runs in a sandbox (Bubblewrap, Seatbelt, or AppContainer)
     and asks for the access it needs. Anything beyond the agent profile
     prompts you first.
4. **UX.** Barely started.
   - Open as many clients as you want at once, in terminals or ACP editors,
     on the same sessions. Every client follows the same live stream and
     approval prompts, whichever one is running the turn.

---
