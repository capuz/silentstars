---
repo: "NAMAN-VERMA-02/wirecheck"
name: "wirecheck"
description: "Catches what AI coding agents get wrong in Python repos: made-up methods, broken callers, unregistered modules, tests that never ran. Claude Code hook, MCP server, GitHub Action."
readmeQualityOk: true
url: "https://github.com/NAMAN-VERMA-02/wirecheck"
homepage: "https://pypi.org/project/wirecheck/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-agents", "claude-code", "code-review", "developer-tools", "github-actions", "linter", "llm", "mcp", "python", "static-analysis"]
stars: 6
forks: 50
openIssues: 120
closedIssues: 103
watchers: 2
contributors: 41
recentReleases: 6
createdAt: "2026-12-12T20:42:31Z"
lastCommitAt: "2026-12-27T10:38:38Z"
lastReleaseAt: "2026-12-25T06:40:04Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 88
undervaluedScore: 71
maintainers: ["NAMAN-VERMA-02", "ShashankS1011", "moaedsamer"]
openGraphImageUrl: "https://opengraph.githubassets.com/8b61025102c30bec678ad202a220d0ba8fd7cafc31b9c8a8757fe7f274621e34/NAMAN-VERMA-02/wirecheck"
discussionCount: 3
---

# wirecheck

**Your coding agent says "Done. All tests pass." wirecheck checks whether that is true, and whether the new code is connected to the rest of your Python repo.**

No model calls, no API key, no dependencies. Your code is parsed, never executed.

## 🚀 Start here

| You want to | Run |
| --- | --- |
| watch it catch a mistake | `uvx wirecheck demo` |
| know how often your agent really tested its work | `uvx wirecheck` |
| check your uncommitted changes | `uvx wirecheck check` |
| stop Claude Code from finishing with errors | `pip install wirecheck`, then `wirecheck install claude` |

Python 3.11+ and Git.

## 🔍 What it catches

The new code is compared with the whole project, including files that the agent never opened.
