---
repo: "Peaky8linders/antifragile-harness"
name: "antifragile-harness"
description: "Know in 60 seconds what the EU AI Act and enterprise security reviews will ask of your AI product. Free, offline Claude Code plugin, MCP server and CLI."
readmeQualityOk: true
url: "https://github.com/Peaky8linders/antifragile-harness"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["ai-governance", "ai-safety", "claude-code-plugin", "compliance", "eu-ai-act", "python", "static-analysis", "regulation-2024-1689"]
stars: 7
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-04-18T21:25:35Z"
lastCommitAt: "2026-12-21T14:41:30Z"
lastReleaseAt: "2026-11-23T18:39:28Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 77
undervaluedScore: 52
maintainers: ["Peaky8linders", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9142a3cac996d7826e06e51e7b710fd1ac67c896f05ede6cc541e79ef4b6ec90/Peaky8linders/antifragile-harness"
---

# Antifragile Harness

> **Know in 60 seconds what the EU AI Act and enterprise security reviews will ask of your AI product:** what to fix before launch, what unblocks enterprise deals, and what can wait until December 2027.

Free and open source (Apache-2.0). It runs fully offline, so your code never leaves your machine. Use it from Claude Code, any MCP client, or a terminal.

## For founders: the 60-second check

**1. Install [uv](https://docs.astral.sh/uv/) once**, unless `uv --version` already works. The plugin uses it to run the engine it carries, so there is nothing else to install.

```bash
curl -LsSf https://astral.sh/uv/install.sh | sh                                     # macOS / Linux
powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"  # Windows
```

**2. Add the plugin inside Claude Code**, then restart Claude Code:

```bash
/plugin marketplace add Peaky8linders/antifragile-harness
/plugin install antifragile-harness@antifragile-harness
```

**3. Open your project in Claude Code and run:**

```bash
/ai-act-quickstart
```
