---
repo: "frostney/pascal-mcp-sdk"
name: "pascal-mcp-sdk"
description: "FreePascal-native MCP (Model Context Protocol) server library — expose tools, resources, and prompts from Pascal programs to AI agents. Zero third-party dependencies, stdio + Streamable HTTP."
readmeQualityOk: true
url: "https://github.com/frostney/pascal-mcp-sdk"
homepage: "https://frostney.github.io/pascal-mcp-sdk/"
language: "Pascal"
languages: ["Pascal", "Python"]
languagePcts: [52, 42]
topics: ["fpc", "freepascal", "mcp", "model-context-protocol", "object-pascal", "ai-agents", "claude", "json-schema", "llm-tools", "mcp-server"]
stars: 5
forks: 1
openIssues: 0
closedIssues: 71
watchers: 1
contributors: 2
recentReleases: 3
createdAt: "2026-07-20T07:27:02Z"
lastCommitAt: "2026-12-16T16:45:51Z"
lastReleaseAt: "2026-12-16T13:31:12Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 70
maintainers: ["frostney", "frostney-skill-refresh[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/c02c2650c4fcb86c940b938e02e66ccb80a4db2ded5956ab390816a14b3153e4/frostney/pascal-mcp-sdk"
---

# pascal-mcp-sdk

Build [Model Context Protocol](https://modelcontextprotocol.io) servers in
Free Pascal. Expose tools, resources and prompts over stdio or Streamable
HTTP on Linux, macOS and Windows. The SDK uses only packages shipped with FPC.

**[Build your first server](https://github.com/frostney/pascal-mcp-sdk/blob/HEAD/docs/guides/quick-start.md)** with lwpt or
plain FPC. Call `greet` from Claude Code, Codex, Grok Bot, Antigravity or T3 Code.

## Install

SDK 4.0.1 supports FPC 3.2.2, 3.2.4 and
[3.3.1 build 17 from fpc-toolchain](https://github.com/frostney/fpc-toolchain/releases/tag/3.3.1-b17).

In an existing [lwpt](https://github.com/frostney/lwpt) project, add the SDK.

```sh
lwpt add frostney/pascal-mcp-sdk@^4.0
```

## Register a tool

Given a `TMCPServer` and a handler named `Greet`, register the tool and
start serving requests. The SDK checks the required `name` argument
before calling your handler.

```pascal
Server.RegisterTool('greet', 'Greet someone by name',
  ObjectSchema.AddString('name', 'Who to greet'), Greet);
RunMCPStdioServer(Server);
```
