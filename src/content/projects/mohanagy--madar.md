---
repo: "mohanagy/madar"
name: "madar"
description: "Stop AI coding agents from rediscovering large TypeScript/Node repos with task-aware local context packs."
readmeQualityOk: true
url: "https://github.com/mohanagy/madar"
homepage: "https://mohanagy.github.io/madar/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-coding-agents", "claude-code", "codebase-analysis", "codex", "copilot", "cursor", "knowledge-graph", "mcp", "nodejs", "static-analysis"]
stars: 21
forks: 9
openIssues: 5
closedIssues: 279
watchers: 1
contributors: 7
recentReleases: 0
createdAt: "2026-04-11T15:14:38Z"
lastCommitAt: "2026-12-08T18:00:48Z"
lastReleaseAt: "2026-04-20T20:54:57Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 93
undervaluedScore: 50
maintainers: ["mohanagy", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4fa3ace42686f19231ba5cd63d854a499792304eed371f559f4e15c7d9fdaf87/mohanagy/madar"
discussionCount: 0
---

# Madar

**Retrieve specific source code for your coding agent.**

Madar builds a local repository graph for JavaScript and TypeScript function lookup by file and symbol. Agents can inspect returned source and request omitted lines.

Broad context discovery and workflow packs are experimental: they can omit necessary evidence and increase total tokens once follow-up reads are counted. Consistent whole-task accuracy and token savings have not been established. Use direct source reads when they are sufficient.

## Try It in 60 Seconds

Install Madar with Node.js 20 or newer. For an experimental discovery preview, run it inside your repository:

```bash
npm install -g @lubab/madar
cd your-repository
madar try "how does authentication work?"
```

`madar try` builds or reuses the local graph, prints an experimental source preview, and shows an optional agent-install command. It does not modify your source code.

For a concrete example, Madar's included password-reset workspace contains this path:

```text
account-routes.ts
  -> PasswordResetService.requestPasswordReset()
  -> userRepository.saveResetToken()
  -> enqueueResetEmailJob()
  -> sendPasswordResetEmail()
```
