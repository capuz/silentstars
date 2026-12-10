---
repo: "realtydev/omada-mcp"
name: "omada-mcp"
description: "TP-Link Omada MCP server with automatic API discovery, validated read/write tools, network diagnostics, and runtime management for stdio and Docker."
readmeQualityOk: true
url: "https://github.com/realtydev/omada-mcp"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [98]
topics: ["claude", "homelab", "mcp", "mcp-server", "model-context-protocol", "network-automation", "omada", "omada-sdn", "tp-link", "typescript"]
stars: 19
forks: 8
openIssues: 1
closedIssues: 2
watchers: 0
contributors: 6
recentReleases: 10
createdAt: "2026-02-19T19:28:34Z"
lastCommitAt: "2026-12-10T15:53:01Z"
lastReleaseAt: "2026-11-16T20:51:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 91
undervaluedScore: 63
maintainers: ["realtydev", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ee386e73df33d0c038de3b92284be6608e25cd0dbb5ddc89ae8341d1a26743f6/realtydev/omada-mcp"
---

# Omada MCP

**Discover, diagnose, and manage your TP-Link Omada network.** A Model Context Protocol server for Claude, Cursor, and other MCP clients. Search the controller's API, inspect operation schemas, and execute validated requests alongside dedicated tools for network diagnostics and configuration. Manage local stdio and Docker installations with the runtime CLI.

> **Release:** [v0.15.1](https://github.com/realtydev/omada-mcp/releases/tag/v0.15.1) includes 113 tools, an optional four-tool compact catalog, preview-first writes, guarded backups, SSID/policy-route workflows, AP locks, PoE scheduling and VPN configuration. **Migration:** pass `dryRun:false` explicitly to apply writes; restores require explicit `recovery` permission. Use `getServerInfo` to confirm the running build.

```text
You:    Why is the guest SSID slow on the upstairs AP?
Claude: (getApRadios → listClientsActivity → getSsidDetail)
        The 5 GHz radio on "AP-Upstairs" is on channel 149 at 80 MHz with 23% retries…
You:    Move it to 36 at 40 MHz, dry run first.
Claude: (setApRadio dryRun=true → setApRadio dryRun=false) Done. Read back and verified.
```
