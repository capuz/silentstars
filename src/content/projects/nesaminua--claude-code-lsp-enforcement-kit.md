---
repo: "nesaminua/claude-code-lsp-enforcement-kit"
name: "claude-code-lsp-enforcement-kit"
description: "Hooks that force Claude Code to use LSP instead of Grep for code navigation. Saves   ~80% tokens"
readmeQualityOk: true
url: "https://github.com/nesaminua/claude-code-lsp-enforcement-kit"
homepage: "https://madsalt.tech/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [80]
topics: ["claude", "claude-ai", "claude-code", "claude-hook", "claude-hooks"]
stars: 384
forks: 35
openIssues: 5
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 2
createdAt: "2026-04-10T11:02:12Z"
lastCommitAt: "2026-12-17T11:14:58Z"
lastReleaseAt: "2026-12-16T14:09:52Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 54
undervaluedScore: 12
maintainers: ["nesaminua"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c4b95b0ad558c973c7bf1ed94c2a0afdf8c09df170b69496b57040c88f811e5/nesaminua/claude-code-lsp-enforcement-kit"
---

Stop burning tokens on Grep and whole-file Reads. Make Claude navigate code like an IDE.

---

## In Action

When Claude greps for a code symbol, the call runs and Claude gets the exact LSP call once per session:

```
LSP-FIRST: Grep pattern contains code symbol(s) [handleSubmit]. This Grep runs;
for symbols LSP is exact and cheaper (find_references / find_definition / find_workspace_symbols):
  handleSubmit:
    mcp__cclsp__find_references("handleSubmit")  (cclsp)
```

When Claude reads a 400-line file whole, the first try is refused with the way to find the part:

```
BIG READ: orders-service.ts is 412 lines (~5k tokens), read whole.
Find the part first: grep -n '<symbol or text>' src/orders-service.ts,
or LSP find_workspace_symbols / find_definition for a symbol.
Then Read with offset/limit (30-80 lines around the match).
Truly need the whole file → repeat the same Read once; it passes.
```

No generic advice. Every message is parametrized by the actual file or symbol Claude touched.
