---
repo: "Microck/canonfig"
name: "canonfig"
description: "one-way sync for AI agent configs across harnesses and machines"
readmeQualityOk: true
url: "https://github.com/Microck/canonfig"
homepage: "https://canonfig.micr.dev"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["ai-agents", "effect", "npm", "canonfig", "cli", "configuration", "mcp", "nodejs", "skills", "sync"]
stars: 16
forks: 2
openIssues: 11
closedIssues: 199
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-05-24T17:50:58Z"
lastCommitAt: "2026-12-16T14:42:10Z"
lastReleaseAt: "2026-09-08T16:26:25Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 98
undervaluedScore: 53
maintainers: ["Microck", "capy-ai[bot]", "mateo19182"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c8030d8af8a4e93305b33f5fa6af13227a6563d956ece25b38b017e64a4b233/Microck/canonfig"
---

---

`canonfig` keeps your global ai agent setup consistent across linux, macos, and
windows. you author it once in `~/.canonfig/` on the Source Machine: shared
instructions, rules, skills, agents, commands, hooks, MCP servers, settings and
tool recipes. canonfig projects that folder into every installed harness's own
global files, publishes it as immutable, signed Profile Revisions, and
Follower Machines mirror and project what they are authorized to receive.
followers never publish changes back.

deterministic actions run first. optional Configuration Agents handle bounded
fallback tasks; an agent's claim never counts as proof of convergence.

[website](https://canonfig.micr.dev) | [documentation](https://canonfig.micr.dev/docs) | [interactive demo](https://canonfig.micr.dev/demo/) | [first sync](https://canonfig.micr.dev/docs/tutorials/first-sync/) | [CLI reference](https://canonfig.micr.dev/docs/reference/cli/)
