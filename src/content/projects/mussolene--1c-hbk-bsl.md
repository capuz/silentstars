---
repo: "mussolene/1c_hbk_bsl"
name: "1c_hbk_bsl"
description: "Open-source toolkit for 1C:Enterprise/BSL: 180 diagnostics, formatter, LSP, CLI, VS Code/Cursor extension, SARIF, MCP server, and RU/EN documentation."
originalDescription: "Open-source toolkit for 1C:Enterprise/BSL: 180 diagnostics, formatter, LSP, CLI, VS Code/Cursor extension, SARIF, MCP server, and RU/EN documentation."
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/mussolene/1c_hbk_bsl"
homepage: "https://mussolene.github.io/1c_hbk_bsl/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["1c", "1c-enterprise", "bsl", "cursor-editor", "formatter", "language-server", "language-server-protocol", "linter", "mcp-server", "model-context-protocol"]
stars: 14
forks: 5
openIssues: 0
closedIssues: 39
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-03-19T09:00:38Z"
lastCommitAt: "2026-11-30T14:11:16Z"
lastReleaseAt: "2026-03-22T21:41:01Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 55
maintainers: ["mussolene", "uasy"]
openGraphImageUrl: "https://opengraph.githubassets.com/ca57b564517c0405699a1f54c5a8e8cbd2b92f0a10f97d8a8520f4525fa025ad/mussolene/1c_hbk_bsl"
---

# 1C HBK BSL

Tools for developing on the **"1C:Enterprise" / BSL** platform: an extension for VS Code and Cursor, a CLI linter, a formatter, and LSP and MCP servers for local integrations.

## What it is

`onec-hbk-bsl` helps keep BSL code in order:

- shows diagnostics in the editor and CLI;
- enables 180 public diagnostic rules;
- formats `.bsl` / `.os`;
- provides navigation, hover, completion, rename and inlay hints via LSP;
- outputs SARIF/JSON for CI;
- provides MCP tools for local AI assistants.

The project does not run the Java analyzer at runtime. The repository publishes two related products: the Toolkit (`CLI`, LSP, MCP and Python API) and the VS Code / Cursor extension with a built-in server.

When installing from PyPI, Python 3.12 or newer is required. Platform VSIX packages contain a ready-made binary and do not require a system Python. The current state is confirmed by CI, the security check, and the artifacts of the specific release.
