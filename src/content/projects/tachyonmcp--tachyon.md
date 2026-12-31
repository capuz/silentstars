---
repo: "tachyonmcp/tachyon"
name: "tachyon"
description: "Fast dual-era framework-agnostic Model Context Protocol (MCP) runtime for Java and Kotlin. Streamable HTTP, native Netty transports, tools, tasks, resources, prompts, completions, skills over MCP, auth, stateless and stateful with resumable session support."
readmeQualityOk: true
url: "https://github.com/tachyonmcp/tachyon"
homepage: "https://tachyonmcp.dev"
language: "Java"
languages: ["Java"]
languagePcts: [88]
topics: ["java", "java-25", "mcp", "netty", "server", "java-21", "ai", "ai-agent-tools", "ai-agents", "ai-agents-mcp"]
stars: 42
forks: 12
openIssues: 10
closedIssues: 32
watchers: 0
contributors: 9
recentReleases: 3
createdAt: "2026-06-15T16:59:19Z"
lastCommitAt: "2026-12-30T08:05:21Z"
lastReleaseAt: "2026-12-20T00:32:43Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 93
undervaluedScore: 49
maintainers: ["renovate[bot]", "kpavlov", "seregamorph"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1270386613/08d29278-7e81-4a1e-9362-17197246830f"
discussionCount: 6
promoted: true
postedAt: "2026-12-26T20:57:35.778Z"
---

<img
    src="https://raw.githubusercontent.com/tachyonmcp/tachyon/HEAD/docs/assets/social-banner.jpg"
    alt="Tachyon MCP banner"
    style="width: 100%; height: auto;border-radius: 10px"
  />

**[Tachyon MCP](https://tachyonmcp.dev)** is a Java 21+ server runtime for the
[Model Context Protocol](https://modelcontextprotocol.io). It implements MCP 2025-11-25 and
2026-07-28 over Streamable HTTP and passes the official conformance suites for both versions.

Build servers with synchronous Java handlers or a coroutine-first Kotlin DSL. Tachyon runs
blocking handlers on virtual threads, keeps them off the Netty event loop, and requires no
application framework.
