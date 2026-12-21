---
repo: "amplemarket/skills"
name: "skills"
description: "Amplemarket skills"
readmeQualityOk: true
url: "https://github.com/amplemarket/skills"
homepage: "https://www.amplemarket.com/skills"
language: "Ruby"
languages: ["Ruby"]
languagePcts: [100]
topics: ["agent-skill-repository", "agent-skills", "ai", "ai-agent", "ai-agent-tools", "skill"]
stars: 6
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 12
recentReleases: 0
createdAt: "2026-03-11T19:39:50Z"
lastCommitAt: "2026-12-21T11:00:17Z"
lastReleaseAt: "2026-03-11T19:54:16Z"
status: "thriving"
tags: []
healthScore: 65
undervaluedScore: 31
maintainers: ["miguelaeh", "fruttasecca", "jqmviegas"]
openGraphImageUrl: "https://opengraph.githubassets.com/d67d128145b2ef90ca1fbc6d16303f21856d23e538ce3a372ba59cd7899d62b2/amplemarket/skills"
---

# Amplemarket Skills

Sales skills for AI agents, designed to be used with the [Amplemarket MCP](https://www.amplemarket.com/blog/mcp).

Each skill is a self-contained directory with a `SKILL.md` file following the [agentskills.io](https://agentskills.io) specification. Skills provide structured instructions that AI agents can follow to execute sales workflows — from prospecting and enrichment to pipeline review and team coaching.

## Install as a Claude Plugin

This repository is also a Claude plugin marketplace. Installing the `amplemarket` plugin makes all skills in the `skills/` directory available from Claude's `/` menu. These skills require the Amplemarket MCP server or connector to be configured separately.

### Claude Web and Claude Desktop

1. Open **Customize > Plugins**.
2. Click the `+` button and choose **Add marketplace**.
3. Choose **Add from a repository** and enter `amplemarket/skills`.
4. Install the **Amplemarket** plugin.

### Claude Code

From Claude Code, add this marketplace and install the plugin:

```text
/plugin marketplace add amplemarket/skills
/plugin install amplemarket@amplemarket
```
