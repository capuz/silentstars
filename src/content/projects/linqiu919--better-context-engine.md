---
repo: "linqiu919/better-context-engine"
name: "better-context-engine"
description: "A self-hostable code context engine — real-time indexing, three-way recall and reranking, relevant fragments to your coding agent within five seconds."
readmeQualityOk: true
url: "https://github.com/linqiu919/better-context-engine"
homepage: "https://bce-doc.wxnext.top"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [62, 27]
stars: 60
forks: 13
openIssues: 0
closedIssues: 6
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-09-10T05:45:11Z"
lastCommitAt: "2026-12-25T03:49:44Z"
lastReleaseAt: "2026-12-12T11:20:34Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 98
undervaluedScore: 46
maintainers: ["linqiu919", "lizhian"]
openGraphImageUrl: "https://opengraph.githubassets.com/a0101bb4a356c49ab7113fa5f3353cd1bfcb161c5481d9103762f0f2d001d906/linqiu919/better-context-engine"
---

Better Context Engine (BCE) is a single-binary code context engine written in Go. It indexes codebases in real time and delivers relevant, curated code fragments to AI coding assistants within a **5-second latency budget** — requiring only **PostgreSQL (with pgvector)** and one model endpoint, with no separate vector database or message queue.

> **Note**
>
> Uploaded source is encrypted at rest with **AES-256-GCM**. Blobs are content-addressed (`sha256(path+content)`) and deduplicated across users, branches, and worktrees so sibling branches only cost their diff.

---

BCE ships an embedded console (`go:embed`, English & Chinese, light & dark themes) where you can inspect why each snippet was recalled, monitor project index health, and tune models live without redeploying.

| Search inspect (fragment attribution & eval cases) | My projects & index inspector |
| :---: | :---: |
|  |  |

**Workspace**

| Index overview | MCP usage |
| :---: | :---: |
|  |  |

| MCP client setup | Agent Skill setup |
| :---: | :---: |
|  |  |

**Admin console**

| User management | Analytics |
| :---: | :---: |
|  |  |

| All projects | MCP management |
| :---: | :---: |
|  |  |
