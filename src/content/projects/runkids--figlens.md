---
repo: "runkids/figlens"
name: "figlens"
description: "🔍 Offline Figma MCP server and CLI for coding agents (Claude Code, Codex, Cursor, OpenCode). Reads saved .fig files: layout, SVG assets, reference renders, screenshot comparison and revision diffs. No Figma login, Dev Mode seat or API rate limits."
readmeQualityOk: true
url: "https://github.com/runkids/figlens"
homepage: "https://figlens.runkids.cc"
language: "Rust"
languages: ["Rust"]
languagePcts: [73]
topics: ["cli", "design-to-code", "figma", "mcp", "offline", "figma-parser", "pi-extension", "pi", "figma-mcp", "claude-code"]
stars: 45
forks: 5
openIssues: 8
closedIssues: 71
watchers: 1
contributors: 5
recentReleases: 10
createdAt: "2026-10-21T19:13:00Z"
lastCommitAt: "2026-12-29T10:26:46Z"
lastReleaseAt: "2026-10-23T17:24:36Z"
status: "thriving"
tags: ["hidden_gem", "funded", "release_machine"]
healthScore: 95
undervaluedScore: 46
maintainers: ["runkids", "github-actions[bot]", "fastcoding-vn-thanh"]
openGraphImageUrl: "https://opengraph.githubassets.com/128dc934068e335f68709b525af2b8d8132dcd7c544377bd4509ec0bc16f832f/runkids/figlens"
fundingLinks: ["KO_FI:https://ko-fi.com/williehung"]
---

figlens turns saved Figma files into design context your coding agent can act on—not just a screenshot to interpret.

- **Build from the source details.** Read layout, text, styles, variables, Dev Mode annotations and Ready for dev status; export vector icons as SVG and images as assets. `bundle` collects a frame's data, assets and reference render; `verify` reports missing files, font checks and handoff limitations. MCP `nodes` can save large node JSON to a file with `out` instead of returning it inline.
- **Compare the running UI.** `compare-image` compares your screenshot with figlens's render and names the layers under differing regions. Review those differences and rendering warnings; it is not a pixel-perfect guarantee.
- **Follow design changes.** `diff` compares saved revisions; `changes` and `watch` report updates to tracked local scopes; `freshness` tells when a saved copy is older than the online file, and `pull` saves a new copy through your own browser sign-in. Save a new `.fig` from Figma to pick up design edits—this is not live Figma sync.
