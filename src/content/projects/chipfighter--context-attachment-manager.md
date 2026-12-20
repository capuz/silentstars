---
repo: "chipfighter/context-attachment-manager"
name: "context-attachment-manager"
description: "Multimodal context management for AI agents. In long chats, Codex and Claude Code can retrieve original screenshots and video keyframes after context compaction. Reuse a Codex draft in Gemini (Google Antigravity App) without uploading it again. Node.js SDK in preview."
readmeQualityOk: true
url: "https://github.com/chipfighter/context-attachment-manager"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["codex", "codex-plugin", "context-management", "mcp", "claude-code", "claude-code-plugin", "ai-agents", "multimodal", "codex-cli", "context-engineering"]
stars: 859
forks: 86
openIssues: 2
closedIssues: 19
watchers: 1
contributors: 10
recentReleases: 10
createdAt: "2026-09-24T05:00:09Z"
lastCommitAt: "2026-12-19T07:33:33Z"
lastReleaseAt: "2026-10-21T13:07:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 26
maintainers: ["chipfighter", "Mqhong", "lin-coco"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1384702527/6eb1460c-2d64-4c28-a917-848d562824d6"
discussionCount: 2
postedAt: "2026-10-24T08:14:50.030Z"
---

**CAM** gives AI agents visual memory. Revisit screenshots, video keyframes and design drafts without uploading them again. Codex and Claude Code can fetch originals even after context compaction. [Switch agents](#handoff) and keep the draft you chose.

## How does CAM retrieve screenshots after context compaction?

CAM indexes images locally and replaces older ones with short IDs. After compaction, Codex and Claude Code can use that index to fetch one or more originals from local chat history. Just describe the image you want.

```mermaid
flowchart TB
    C["Codex"] --> P(["Client adapters"])
    G["Gemini"] --> P
    A["Claude Code"] --> P
    Y["Your Agent"] --> S(["Node.js SDK"])
    P --> M["CAM<br/>Multimodal context"]
    S --> M
    M --> I["Index assets"]
    M --> O["Omit old images"]
    M --> R["Fetch originals"]
    M --> H["Share decisions"]
    classDef core fill:#18558f,color:#fff,stroke:#144d83,stroke-width:2px
    classDef entry fill:#eaf3ff,color:#164679,stroke:#8eb5e1
    classDef task fill:#e4f6ef,color:#105540,stroke:#7dbba9
    class M core
    class P,S entry
    class I,O,R,H task
```
