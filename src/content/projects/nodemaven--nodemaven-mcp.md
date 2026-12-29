---
repo: "nodemaven/nodemaven-mcp"
name: "nodemaven-mcp"
description: "MCP server for NodeMaven residential proxies: geo-targeted proxy strings, sticky sessions, connection checks and usage"
readmeQualityOk: true
url: "https://github.com/nodemaven/nodemaven-mcp"
language: "Python"
languages: ["Python"]
languagePcts: [98]
topics: ["ai-tools", "llm-tools", "mcp", "mcp-server", "mobile-proxy", "model-context-protocol", "nodemaven", "proxy", "python", "residential-proxy"]
stars: 34
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 10
createdAt: "2026-10-05T19:14:58Z"
lastCommitAt: "2026-12-29T15:45:34Z"
lastReleaseAt: "2026-12-29T15:47:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 37
maintainers: ["alkaz-nodemaven", "xmacg198620", "nicklynn99"]
openGraphImageUrl: "https://opengraph.githubassets.com/50d2dfcf0a6e31df80b7b1ffc7a681dbf4d62284c2c36bfeee676df6efed55c3/nodemaven/nodemaven-mcp"
---

# nodemaven-mcp

*Real tool calls; the account login and the exit IP are masked.*

An [MCP](https://modelcontextprotocol.io) server for [NodeMaven](https://nodemaven.com)
residential, mobile and ISP proxies. It lets an AI assistant build proxy strings with
geo-targeting and sticky sessions, check that a proxy connects and where it exits, test
it against a site, connect the static IPs of ISP proxy orders, look up locations, read
traffic usage, manage sub-users and whitelisted IPs, ask ChatGPT and Gemini as a user in a given country sees them, and drive a remote
Chrome on NodeMaven's Scraping Browser.

The tools that change the account (sub-users, whitelisted IPs) refuse to run until you
allow writes. The LLM API and Scraping Browser tools work without that: they change
nothing on the account, but `ask_llm` spends LLM credits and browser sessions use proxy
traffic.
