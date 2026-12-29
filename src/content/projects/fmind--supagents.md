---
repo: "fmind/supagents"
name: "supagents"
description: "Maintain shared subagent instructions across AI coding tools."
readmeQualityOk: true
url: "https://github.com/fmind/supagents"
homepage: "https://pkg.go.dev/github.com/fmind/supagents/v5"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["ai-agents", "cli", "subagents", "agent-skills", "coding-agents", "go"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-05-02T07:47:32Z"
lastCommitAt: "2026-12-29T12:00:29Z"
lastReleaseAt: "2026-12-22T21:04:46Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 97
undervaluedScore: 67
maintainers: ["fmind"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9499ddcd299d45f1069da1f607016a1ce76c51a0f3cf5a4eda966bfb9caa5aa/fmind/supagents"
fundingLinks: ["CUSTOM:https://donate.stripe.com/4gw8xT9oVbCc98s7ss"]
---

# Supagents

Maintain shared subagent instructions across **13 AI coding tools** from one canonical Git source.

Compile Markdown role definitions into native Markdown or TOML configs while keeping every tool's native settings explicit.

```mermaid
mindmap
  root((supagents))
    Sources
      Roles .agents/supagents
      Partials _*.md
      Optional config.yaml
    Commands
      init
      build
      check
      list and clean
    Outputs
      11 Markdown harnesses
      Codex and Vibe TOML
    Safety
      Offline static binary
      Ownership markers
      Atomic writes
```
