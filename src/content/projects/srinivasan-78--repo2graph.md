---
repo: "Srinivasan-78/repo2graph"
name: "repo2graph"
description: "Maps your codebase so AI coding agents can answer questions about it and show the exact file and lines behind every answer. Runs on your computer, with no API key."
readmeQualityOk: true
url: "https://github.com/Srinivasan-78/repo2graph"
homepage: "https://srinidevops.com/repo2graph/"
language: "Python"
languages: ["Python"]
languagePcts: [96]
topics: ["code-analysis", "dependency-graph", "github-action", "python", "static-analysis", "visualization", "code-graph", "graphrag", "mcp", "model-context-protocol"]
stars: 9
forks: 8
openIssues: 0
closedIssues: 284
watchers: 1
contributors: 9
recentReleases: 6
createdAt: "2026-08-23T08:15:30Z"
lastCommitAt: "2026-12-16T16:20:39Z"
lastReleaseAt: "2026-09-24T13:30:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 100
undervaluedScore: 75
maintainers: ["Srinivasan-78", "dependabot[bot]", "prod-igy-bot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1343530225/ae9f76f9-0707-48f7-b13c-37c45bb1f053"
discussionCount: 0
---

**AI coding agents hallucinate about your codebase: they answer confidently about code they never read.**
Every answer cites file and line, and the benchmark against grep shows where grep wins.

- **Cited:** every block of source it returns is headed `[cite: path:start-end]`.
- **Bounded:** replies fit a token ceiling the tool enforces, at most 12,000 tokens over MCP.
- **Follows the code:** who calls whom, who imports what, and which files keep changing together in git.
- **Where you already work:** the CLI, an MCP server for Claude Code and Cursor, or a GitHub Action.
- **Measured against grep:** [where repo2graph wins, and where grep does](#is-it-better-than-grep).
- **Local:** no model, no API key, no network calls by default ([details](https://github.com/Srinivasan-78/repo2graph/blob/HEAD/.github/SECURITY.md#what-never-leaves-your-machine)).

## Try it

```bash
uvx repo2graph demo                                   # bundled example repo, five questions answered
uvx repo2graph build . -o .r2g                        # index your own code
uvx repo2graph rag "how does routing work" -o .r2g    # a cited, budget-bounded context pack
```
