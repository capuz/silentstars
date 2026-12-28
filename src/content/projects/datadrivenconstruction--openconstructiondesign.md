---
repo: "datadrivenconstruction/OpenConstructionDesign"
name: "OpenConstructionDesign"
description: "Open-source CAD-BIM editor where you and your AI build the same model with the same 144 tools: desktop, browser, CLI, MCP, IFC in/out, ERP link."
readmeQualityOk: true
url: "https://github.com/datadrivenconstruction/OpenConstructionDesign"
homepage: "https://openconstructiondesign.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["architecture", "bim", "cad", "construction", "engineering", "ifc", "open-source", "rust", "aec", "ai-agents"]
stars: 314
forks: 61
openIssues: 3
closedIssues: 3
watchers: 4
contributors: 2
recentReleases: 10
createdAt: "2026-11-19T16:02:45Z"
lastCommitAt: "2026-12-28T12:13:25Z"
lastReleaseAt: "2026-11-29T14:39:35Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 29
maintainers: ["datadrivenconstruction"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0f242e086522a231f19eb67b7bc80df026f84497e8c5da4d43c500a8e0c4029/datadrivenconstruction/OpenConstructionDesign"
discussionCount: 2
---

## Work with your AI agent

There are three ways in, and all of them end in the same editable model. Use the assistant that is
built into the editor, connect the agent you already have, or let an agent work with nothing but a
shell.

### 1. The assistant in the editor

Press **Ctrl+J** and say what you need. The answer is a draft in your model, not a block of text.

**A recorded run.** The office sample with version 2.1.1 and a cloud model:

Bring your own AI provider or a local model: [AI assistant](https://github.com/datadrivenconstruction/OpenConstructionDesign/blob/HEAD/docs/user/ai-assistant.md).

### 2. Your own agent, over MCP

Any client that speaks MCP over HTTP can connect. It gets the same catalog as the built-in
assistant: 221 tools in version 2.1.1, 89 that read the model and 132 that change it.

**With the editor open.** Turn on **MCP server** in the AI settings, copy the setup it shows and
paste it into your client:

```json
{ "mcpServers": { "ddc-editor": {
    "type": "http", "url": "http://127.0.0.1:47621/mcp",
    "headers": { "Authorization": "Bearer <token>" } } } }
```
