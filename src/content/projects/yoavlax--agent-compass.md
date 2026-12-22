---
repo: "YoavLax/agent-compass"
name: "agent-compass"
description: "Get your repo ready for AI."
readmeQualityOk: true
url: "https://github.com/YoavLax/agent-compass"
homepage: "https://agentcompass.ashymeadow-b5411f47.eastus.azurecontainerapps.io/"
language: "Python"
languages: ["Python"]
languagePcts: [85]
topics: ["agentic-ai", "ai-agents", "ai-agents-cli", "ai-agents-platform", "claude-code", "github-copilot", "quality-ai-platform", "static-analysis"]
stars: 39
forks: 1
openIssues: 9
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 3
createdAt: "2026-07-29T18:16:16Z"
lastCommitAt: "2026-12-22T20:12:12Z"
lastReleaseAt: "2026-12-22T20:16:04Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem"]
healthScore: 71
undervaluedScore: 20
maintainers: ["YoavLax", "bechor25", "roybenshlomo"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1316443332/a7ba4117-592a-4af4-8b6f-57e6d91e98a0"
discussionCount: 1
---

# AgentCompass

**Is your repo ready for AI coding agents? Get a score, a grade, and a ranked
list of fixes for GitHub Copilot and Claude Code — deterministic, offline, no
model calls.**

## Try it

With [uv](https://docs.astral.sh/uv/) installed, from inside your repository:

```bash
uvx agentcompass-cli .
```

Or paste any public GitHub URL into the
**[hosted web UI](https://agentcompass.ashymeadow-b5411f47.eastus.azurecontainerapps.io/)**.

## Show your score

```bash
uvx agentcompass-cli . --format badge
```

prints a Markdown badge to paste into your README. Run it with `owner/name`
instead of `.` to link the badge to that repository's live report. The web UI
offers the same snippet for each online scan. It is a static image, so regenerate it after your
score changes.

### Add it to CI in 5 lines

```yaml
- uses: actions/checkout@v4
- uses: YoavLax/agent-compass@v1
  with:
    min-score: 70
    fail-on: error
```

To host the web UI yourself, run `docker compose up` — see
[Quickstart](#quickstart) below.
