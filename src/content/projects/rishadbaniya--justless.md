---
repo: "rishadbaniya/justless"
name: "justless"
description: "Up to 171× less for your coding agent to read. Compact command output, a local code graph and exact recall. Zero network calls."
readmeQualityOk: true
url: "https://github.com/rishadbaniya/justless"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["claude-code", "cli", "code-graph", "codex", "cursor", "graph", "llm", "llm-agents", "rust", "token"]
stars: 16
forks: 3
openIssues: 0
closedIssues: 2
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-11-18T06:02:32Z"
lastCommitAt: "2026-12-27T10:37:01Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 49
maintainers: ["rishadbaniya", "NotSugat"]
openGraphImageUrl: "https://opengraph.githubassets.com/7aef50263574c412fdd404ee99f3b2dee01b82c4103cfb26b832e8af372d0aff/rishadbaniya/justless"
---

100% local · zero LLM · zero telemetry · ~3 ms run overhead · Apache-2.0

---

## Install

Run one command inside your project (builds from source; requires [Rust](https://rustup.rs) 1.91+ and a C compiler):

```sh
curl -fsSL https://raw.githubusercontent.com/rishadbaniya/justless/main/install.sh | sh -s -- claude
```

- Swap `claude` for `codex`, `agy`, `cursor`, `gemini`, `copilot`, `opencode`, `windsurf`, `cline`, `roo`, `kiro`, or `kilo` (or omit it to configure every detected agent).
- Want a faster, smaller build? Pass `--lite` (19 MB, no Tree-sitter grammars or proxy; full command compaction + Rust/text graph) or `--core` (`lang-core` pack), or set `JUSTLESS_FEATURES=...`.
- See [Install & configure](https://github.com/rishadbaniya/justless/blob/HEAD/docs/reference.md#install-and-configure-agents) for `--global` user hooks, `--mcp`, `--statusline`, Homebrew (`Formula/justless.rb`), and `init --remove`.
