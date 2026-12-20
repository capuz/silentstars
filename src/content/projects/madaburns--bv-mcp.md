---
repo: "MadaBurns/bv-mcp"
name: "bv-mcp"
description: "BlackVeil (blackveil-dns) checks DNS and email security, shows SPF, DKIM and DMARC evidence, and helps verify fixes. MCP server and CLI. Source-available (BUSL-1.1)."
readmeQualityOk: true
url: "https://github.com/MadaBurns/bv-mcp"
homepage: "https://blackveilsecurity.com"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
topics: ["agentic", "ai", "cybersecurity", "llm", "mcp", "saas", "ai-tools", "cloudflare-workers", "dkim", "dmarc"]
stars: 9
forks: 6
openIssues: 7
closedIssues: 226
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2026-02-23T01:32:53Z"
lastCommitAt: "2026-12-20T09:37:48Z"
lastReleaseAt: "2026-03-31T03:23:10Z"
status: "thriving"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 99
undervaluedScore: 76
maintainers: ["MadaBurns", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/36c5c18f9c401275fb9609f49b5a4d129d0f66e3d41f8febb2020c2d4d0fc713/MadaBurns/bv-mcp"
---

# BlackVeil — DNS and email security

**Could someone send a fake invoice in your name?**

Source-available DNS & email security scanner for Claude, VS Code, Grok Build (formerly Cursor) and other MCP clients. Check what SPF authorises and what DMARC asks receivers to do. See the evidence, plan a change and recheck it from your assistant or the CLI.

[**Try the interactive example**](https://www.blackveilsecurity.com/proof) · [Scan a domain](https://www.blackveilsecurity.com/scanner) · [Connect an assistant](#run-your-first-check)

[Worked example](#a-dmarc-finding) · [CLI](#cli) · [Prompts](#example-prompts) · [Tools](#tools) · [Scoring](#quality--reliability) · [Pricing](#pricing)

## Run your first check

**Claude web or Desktop** · Open [BlackVeil DNS Security](https://claude.ai/directory/blackveil-dns) and choose **Connect** or **Install** if needed. In a new chat, open **+ → Connectors** and enable BlackVeil. Review any permissions. If the listing is unavailable, [add a custom connector](https://github.com/MadaBurns/bv-mcp/blob/HEAD/docs/client-setup.md#claude-desktop) with this URL.

`https://dns-mcp.blackveilsecurity.com/mcp`
