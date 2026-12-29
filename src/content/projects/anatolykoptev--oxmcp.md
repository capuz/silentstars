---
repo: "anatolykoptev/oxmcp"
name: "oxmcp"
description: "Mount MCP servers as a folder. Run tools from your shell, Claude Code or Codex. In a test with 300 tools, finding one took 97% fewer tokens than loading all 300 definitions."
readmeQualityOk: true
url: "https://github.com/anatolykoptev/oxmcp"
homepage: "https://oxfound.com/products/oxmcp"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["cli", "filesystem", "fuse", "mcp", "model-context-protocol", "nfs", "rust", "agent-tools", "ai-agents", "linux"]
stars: 9
forks: 2
openIssues: 8
closedIssues: 46
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-12-09T10:43:29Z"
lastCommitAt: "2026-12-29T14:36:23Z"
lastReleaseAt: "2026-12-28T08:21:15Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 95
undervaluedScore: 64
maintainers: ["krolik-release-bot[bot]", "Xopoko", "anatolykoptev"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1489748802/95e1e903-9b22-4e34-bb5b-c7a5c892dbd8"
---

Give Claude Code, Codex or your shell a folder of tools.<br>
  Run a command and filter the result before it reaches the chat.

Ask for a payment guide and only the docs server needs to start. With a saved catalog, your assistant can browse every folder while the other servers stay idle. In our [300-tool test](#benchmarks), finding one tool took **97% fewer tokens** than loading all the definitions.

**[OxMCP v0.5.0](https://github.com/anatolykoptev/oxmcp/releases/tag/v0.5.0)** adds `--progressive-start` on macOS. Use a tool as soon as it’s ready while the rest of the catalog loads. You can also [keep a connection open for repeated calls](https://github.com/anatolykoptev/oxmcp/blob/main/docs/macos.md#repeated-calls-to-one-tool).

## Try it

Find three links in the OpenAI docs. This example uses Homebrew on macOS or Linux and an empty folder at `~/mcp`. Linux also needs FUSE 3. For other setups, see [installation options](#install).
