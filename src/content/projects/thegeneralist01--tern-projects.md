---
repo: "thegeneralist01/tern-projects"
name: "tern-projects"
description: "Tern plugin: Curated multi-folder projects, pinned chats, and unified search across OMP, Claude Code, Codex, Pi, OpenCode, and Cursor."
readmeQualityOk: true
url: "https://github.com/thegeneralist01/tern-projects"
homepage: "https://tern-projects.thegeneralist01.com/"
language: "Rust"
languages: ["Rust", "Luau"]
languagePcts: [54, 36]
topics: ["agent", "claude-code", "codex", "coding-assistant", "cursor", "developer-tools", "omp", "opencode", "pi", "productivity"]
stars: 35
forks: 16
openIssues: 0
closedIssues: 8
watchers: 2
contributors: 10
recentReleases: 10
createdAt: "2026-10-15T18:42:24Z"
lastCommitAt: "2026-12-21T19:47:54Z"
lastReleaseAt: "2026-11-13T17:51:10Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 53
maintainers: ["thegeneralist01", "chrisro320", "Zestful-ss"]
openGraphImageUrl: "https://opengraph.githubassets.com/46d5a7bfbdce12fbff5f912cd6444e7db5507caab3fd07fa4ec88677c1f35c98/thegeneralist01/tern-projects"
---

A native, keyboard-first command center for your AI coding life inside <a href="https://stencil.so/tern">Tern</a>.</p>

---

## Quickstart

Run this inside Tern:

```sh
tern plugin install github.com/thegeneralist01/tern-projects
```

Then press **`⇧⌘B`** (`Ctrl+Shift+B` on Windows/Linux) to show or hide the sidebar. Tern's preset owns `⇧⌘B` for browser picture-in-picture, so on first start Projects writes a one-time `shift+cmd+b` → `plugin.tern-projects.projects` binding to Tern's `settings.json` unless you already bound that chord — change it any time in **Tern Settings → Keyboard → Projects**.

Tern fetches the plugin and its background Rust engine builds automatically on first load. No manual compile step is needed; Cargo and your platform's native C build tools are required.
