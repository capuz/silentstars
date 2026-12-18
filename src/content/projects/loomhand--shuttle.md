---
repo: "loomhand/shuttle"
name: "shuttle"
description: "Local computer-use host: agents drive your own macOS or Windows desktop over MCP stdio, with your own model keys and kill switch, allowlist and confirm guard rails."
readmeQualityOk: true
url: "https://github.com/loomhand/shuttle"
homepage: "https://loomhand.github.io/shuttle/"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [73, 25]
topics: ["agpl", "ai-agents", "byok", "computer-use", "linux", "macos", "mcp", "rust", "typescript", "windows"]
stars: 71
forks: 1
openIssues: 2
closedIssues: 69
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-17T09:38:43Z"
lastCommitAt: "2026-12-18T15:06:06Z"
lastReleaseAt: "2026-10-20T05:26:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 99
undervaluedScore: 42
maintainers: ["CMGS", "tonicmuroq"]
openGraphImageUrl: "https://opengraph.githubassets.com/4b6634c18ea3364873115c7a2f29b7a51763139bdf4fa087e674f72c0307a369/loomhand/shuttle"
---

# shuttle

shuttle (binary `shuttle`, app Shuttle) is a computer-use host that runs on your own machine. Local agents such as Claude Code, Codex and Cursor start it as an MCP server over stdio and drive your desktop through it: whole GUI plans in one call (`gui_plan`), scripts against a desk API (`script_run`), single accessibility-tree calls (`desk`) and screenshots. Model calls for target picking, grounding and checks go to an OpenAI-compatible endpoint and key you configure, OpenRouter by default (bring your own key).

shuttle is part of [loomhand](https://github.com/loomhand). Its input, capture and window layer is [cua-driver](https://github.com/loomhand/cua) (MIT).

**Documentation: [loomhand.github.io/shuttle](https://loomhand.github.io/shuttle/)** (source in [`docs/`](https://github.com/loomhand/shuttle/blob/HEAD/docs/)).
