---
repo: "Mintfull-Agency/mintymcpserver"
name: "mintymcpserver"
description: "PrestaShop module (8.1 to 9.2, plus a best-effort 1.7.8 build) that turns the shop into an MCP server for any AI assistant (Claude, ChatGPT, Codex...): OAuth 2.1, rights bounded by the employee's profile, 200+ tools, audit log and undo."
readmeQualityOk: true
url: "https://github.com/Mintfull-Agency/mintymcpserver"
language: "PHP"
languages: ["PHP"]
languagePcts: [95]
topics: ["claude", "mcp", "model-context-protocol", "oauth2", "prestashop", "prestashop-module", "ai-assistant", "chatgpt", "codex"]
stars: 9
forks: 9
openIssues: 1
closedIssues: 14
watchers: 1
contributors: 8
recentReleases: 4
createdAt: "2026-11-30T06:36:59Z"
lastCommitAt: "2026-12-24T10:48:03Z"
lastReleaseAt: "2026-12-23T10:30:27Z"
status: "newborn"
tags: ["hidden_gem", "fork_magnet"]
healthScore: 98
undervaluedScore: 72
maintainers: ["MaximeBen", "Progi1984", "NicoVmax"]
openGraphImageUrl: "https://opengraph.githubassets.com/f694c8c51e51caad008bf4689f4abb2afa2f29bfe9719f0295ad720c9e2fbcbb/Mintfull-Agency/mintymcpserver"
---

# Minty MCP Server

> A PrestaShop 8.1+ and 9 module that turns your shop into an MCP server: AI assistants (Claude, ChatGPT, Codex, or any other MCP client) read and update the shop on behalf of a back-office employee, never beyond that employee's PrestaShop permissions.

Minty MCP Server (`mintymcpserver`) is a standalone module for PrestaShop 8.1 to 9.2 (PHP 8.1+), published by Mintfull Agency under the Academic Free License 3.0 (AFL-3.0), like PrestaShop's native modules. Employees connect their AI assistant with their back-office account through OAuth 2.1, or with a personal access key. Every call is checked against three layers of rights, written to an audit log, and most writes are kept in a change history so they can be undone. Other modules can add their own tools, prompts and rights through two hooks, or publish their tools with the `#[McpTool]` / `#[PsMcpTool]` attributes of PrestaShop's official MCP server. They can also add their own files to order exports through a third hook.
