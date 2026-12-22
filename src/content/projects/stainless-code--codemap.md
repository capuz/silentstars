---
repo: "stainless-code/codemap"
name: "codemap"
description: "Cut AI-agent token waste ~90% — query a local SQLite structural index of your JS/TS/CSS codebase with SQL in one round-trip instead of 3–5 file reads. Symbols, imports, calls, components, CSS tokens, coverage, markers. CLI, MCP (21 tools), HTTP, GitHub Action, ESM API. 71 recipes; AST+resolver; SARIF/audit/baselines for CI."
readmeQualityOk: true
url: "https://github.com/stainless-code/codemap"
homepage: "https://stainless-code.com/codemap"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["ai-agents", "ai-coding", "ast", "code-graph", "code-index", "code-intelligence", "code-navigation", "codebase", "css", "cursor"]
stars: 8
forks: 2
openIssues: 46
closedIssues: 97
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-06T14:38:36Z"
lastCommitAt: "2026-12-22T12:47:21Z"
lastReleaseAt: "2026-04-08T11:10:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 91
undervaluedScore: 63
maintainers: ["SutuSebastian"]
openGraphImageUrl: "https://opengraph.githubassets.com/c705e5b0593baa637a88658a18690e77a9fef93571341ee80fea371aeae515cd/stainless-code/codemap"
fundingLinks: ["GITHUB:https://github.com/SutuSebastian"]
discussionCount: 0
---

# Codemap

**Query your codebase.** Local codebase intelligence for AI agents — a SQLite index of symbols, imports, calls, and more structural metadata so agents answer “where / what / who” with **SQL** and recipes instead of scanning the tree.

- **Not** grep by default — use ripgrep / your IDE for raw text. Opt-in FTS5 (`--with-fts` / `fts5: true`) when body matches need to JOIN with structure.
- **Is** a fast, token-efficient way to navigate **structure**.

**Docs:** [https://stainless-code.com/codemap](https://stainless-code.com/codemap)

---

## What you get

Structural questions in **one SQL round-trip** instead of 3–5 file reads — symbol definitions, import direction, components, CSS tokens, `@deprecated` symbols, and more. Named patterns ship as recipes (`codemap query --recipe …`); full catalog and schema live in the docs.

---

## Install

With npm or Bun — the installed `codemap` command runs on Node **`>=22.14.0`**. With only Bun (**`>=1.0.31`**), run `bunx @stainless-code/codemap` instead:

```bash
npm install -g @stainless-code/codemap
# or: bun add -g @stainless-code/codemap
```

With Homebrew on macOS or Linux — the formula installs Node as a dependency:
