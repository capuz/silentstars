---
repo: "veritas501/ida-hub-agent-skills"
name: "ida-hub-agent-skills"
description: "Orchestrate multiple IDA Pro instances through a central Hub, enabling AI agents to perform complex cross-instance reverse engineering tasks"
originalDescription: "Orchestrate multiple IDA Pro instances through a central Hub, enabling AI agents to perform complex cross-instance reverse engineering tasks"
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/veritas501/ida-hub-agent-skills"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 25
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-03-13T02:53:29Z"
lastCommitAt: "2026-12-29T05:34:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 76
undervaluedScore: 43
maintainers: ["veritas501"]
openGraphImageUrl: "https://opengraph.githubassets.com/b097ae08df20b265799f6111e84cf6e96fa69a83b93a9df54492aec7a7b4f470/veritas501/ida-hub-agent-skills"
---

# IDA Hub

IDA Hub is a session management tool for IDA Pro aimed at automated reverse engineering analysis. A single Go binary provides both a CLI and a local Hub Server. The local `idat` and the remote IDA GUI register over WebSocket, and Agents or scripts run decompilation, disassembly, cross-reference, and custom IDA Python tasks through the CLI.

```mermaid
flowchart LR
    subgraph server["ida-hub"]
        internal["internal hub.sock"]
        pub["public wss :18834"]
    end

    Agent(["Agent"]) --> Skill["Agent Skill"] --> CLI["idahub CLI"]
    CLI -- HTTP --> internal
    IDAT["local idat"] -- WebSocket --> internal
    Plugin["IDA GUI plugin"] -- "WebSocket (TLS)" --> pub
```

Resolve the name `main` into a function in a local session for `/bin/ls`:
