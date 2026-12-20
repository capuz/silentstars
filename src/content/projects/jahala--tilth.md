---
repo: "jahala/tilth"
name: "tilth"
description: "Smart code reading for humans and AI agents. Definitions, callers, dependencies and function-level diffs from tree-sitter. One binary, no index. MCP server + CLI. Install: cargo install tilth or npx tilth"
readmeQualityOk: true
url: "https://github.com/jahala/tilth"
homepage: "https://plotplot.ai/tilth/"
language: "Rust"
languages: ["Rust"]
languagePcts: [96]
topics: ["ai-agents", "cli", "context-engineering", "code-navigation", "code-search", "developer-tools", "mcp", "mcp-server", "rust", "tree-sitter"]
stars: 361
forks: 30
openIssues: 38
closedIssues: 103
watchers: 3
contributors: 23
recentReleases: 0
createdAt: "2026-02-09T17:27:39Z"
lastCommitAt: "2026-12-20T09:41:15Z"
lastReleaseAt: "2026-03-06T14:20:08Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 92
undervaluedScore: 33
maintainers: ["jahala", "jihtsan"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b531f2a5b067e95b8b35b2836649e22a07e37d6904c7e26da132f61702447ba/jahala/tilth"
fundingLinks: ["BUY_ME_A_COFFEE:https://buymeacoffee.com/jahala"]
---

# tilth

**Smart code reading for humans and AI agents.** tilth parses your code with tree-sitter and answers questions that text search can't. It shows where a symbol is defined, who calls it, what it calls, what depends on a file, and what changed at function level.

tilth is one binary. It works as a command-line tool and as an MCP server, which is how most agent hosts connect to tools. It builds no index and needs no setup.

```
$ tilth fastapi/dependencies/utils.py
# fastapi/dependencies/utils.py (1026 lines, ~9.6k tokens)

[1-]   imports: dataclasses, inspect, sys
[86-110]     fn ensure_multipart_is_installed
           def ensure_multipart_is_installed() -> None
[113-125]    fn get_parameterless_sub_dependant
           def get_parameterless_sub_dependant(*, depends: params.Depends, path: str) -> Dependant
[128-179]    fn get_flat_dependant
           def get_flat_dependant(
...
[203-215]    fn _get_signature
           def _get_signature(call: Callable[..., Any]) -> inspect.Signature
[218-232]    fn get_typed_signature
           def get_typed_signature(call: Callable[..., Any]) -> inspect.Signature
...
```
