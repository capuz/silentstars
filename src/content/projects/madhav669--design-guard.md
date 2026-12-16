---
repo: "madhav669/design-guard"
name: "design-guard"
description: "Design System governance, deterministic AST codemod CLI & MCP server for React, Next.js, React Native, Svelte, Vue, Swift & Kotlin."
readmeQualityOk: true
url: "https://github.com/madhav669/design-guard"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
topics: ["ast", "codemod", "design-system", "developer-tools", "jetpack-compose", "mcp", "nextjs", "react", "svelte", "swiftui"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 5
createdAt: "2026-12-14T01:38:20Z"
lastCommitAt: "2026-12-16T16:47:32Z"
lastReleaseAt: "2026-12-16T07:29:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 58
maintainers: ["madhav669", "wilsonccccc"]
openGraphImageUrl: "https://opengraph.githubassets.com/be74e29bfefbd65c3e9c06a2206c169d3bab60d8775ad78a6a0b4ada5d903d19/madhav669/design-guard"
---

---

## Why `design-guard`?

In the AI coding era, coding agents and fast-moving teams routinely generate raw `<button>` tags, hardcoded `#hex` colors, unsafe Next.js SSR globals, and outdated framework patterns that silently erode design consistency.

**`design-guard`** solves this at four layers:
1. **Deterministic AST Governance (`check`):** Uses real compiler/parser ASTs (`ts-morph`, `svelte/compiler`, `@vue/compiler-sfc`, `web-tree-sitter` WASM) across **7 UI ecosystems**—never brittle regexes.
2. **Version-Targeted Codemods (`migrate`):** Automatically migrates legacy patterns (e.g., Next.js `14 → 16`, Svelte `3 → 5 Runes`, Vue `2 → 3`, SwiftUI `.foregroundColor → .foregroundStyle`, Jetpack Compose Material `2 → 3`) with a reverse-offset-safe patch engine and optional LLM fallback.
3. **Live IDE Diagnostics & Quick Fixes (`lsp` + VS Code extension):** Streams real-time squigglies and 1-click Quick Fixes via `design-guard lsp --stdio` and [`extensions/vscode`](https://github.com/madhav669/design-guard/blob/HEAD/extensions/vscode).
4.
