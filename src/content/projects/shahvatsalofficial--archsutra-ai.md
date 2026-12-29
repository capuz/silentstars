---
repo: "shahvatsalofficial/archsutra-ai"
name: "archsutra-ai"
description: "Open-source software architecture agent: audit, design, threat-model and modernize with Claude Code, Cursor, Codex, Copilot and Gemini CLI. No extra API key."
readmeQualityOk: true
url: "https://github.com/shahvatsalofficial/archsutra-ai"
homepage: "https://shahvatsalofficial.github.io/archsutra-ai/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [58, 36]
topics: ["adr", "agent-skills", "ai-agent", "architecture-audit", "architecture-review", "c4-model", "claude-code", "cli", "codex", "cursor"]
stars: 7
forks: 2
openIssues: 12
closedIssues: 9
watchers: 0
contributors: 7
recentReleases: 10
createdAt: "2026-10-30T19:41:11Z"
lastCommitAt: "2026-12-29T05:37:14Z"
lastReleaseAt: "2026-12-10T18:48:15Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 87
undervaluedScore: 60
maintainers: ["shahvatsalofficial", "Shubham-Mohite7", "vatsaltechnosoft"]
openGraphImageUrl: "https://opengraph.githubassets.com/c20ba9b426d3a257240928304fe740efed23f8120aa2c0326c10b6be590f946d/shahvatsalofficial/archsutra-ai"
discussionCount: 0
---

# ArchSutra AI

**Find architecture risks in a repo, with `file:line` proof.** Offline CLI. No extra API key inside Claude Code, Cursor, Codex, Copilot, or Gemini CLI.

## 60-second start

```bash
npx --yes archsutra-ai@0.8.6 audit . --output arch-report
```

Open `arch-report/audit-report.html`. Diagrams are inline SVG. Nothing is uploaded.

## Pick a path

| You are | Do this |
|---|---|
| Developer | `npx --yes archsutra-ai@0.8.6 audit . --output arch-report` |
| Tech lead | `npx --yes archsutra-ai@0.8.6 map . --output arch-map` |
| Security | `npx --yes archsutra-ai@0.8.6 audit . --fail-on high` |
| CTO | [Trust centre](https://shahvatsalofficial.github.io/archsutra-ai/handbook/17-trust-centre.html) |
| AI IDE | `npx --yes archsutra-ai@0.8.6 install --host cursor --target . --dry-run` |

GitHub Action: [reusable workflow](https://github.com/shahvatsalofficial/archsutra-ai/blob/HEAD/.github/workflows/archsutra-reusable.yml) at `v0.8.6`.

## What you get

- Map, audit, SARIF, HTML, baseline, drift.
- Optional intel (`intel-sync` contacts public advisory hosts). `explain --ollama` and `serve` stay on `127.0.0.1`.
- 101 rules. Zero runtime dependencies. Node 20+.
