---
repo: "dmgrok/agent-plugins"
name: "agent-plugins"
description: "Discover and install plugins and skills for AI coding agents, with a searchable catalog and automated provider updates."
readmeQualityOk: true
url: "https://github.com/dmgrok/agent-plugins"
homepage: "https://dmgrok.github.io/agent-plugins/"
language: "Python"
languages: ["Python"]
languagePcts: [97]
topics: ["agent", "mcp-server", "skills", "agent-skills", "ai-agents", "claude-code", "developer-tools"]
stars: 21
forks: 3
openIssues: 25
closedIssues: 71
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-01-08T22:50:15Z"
lastCommitAt: "2026-12-08T18:02:09Z"
lastReleaseAt: "2026-01-17T06:38:37Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 94
undervaluedScore: 60
maintainers: ["github-actions[bot]", "dmgrok", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/5b8ccb732fbc917a539b6e4f9dc036131f03a0a18ea067c910cd241c8999f917/dmgrok/agent-plugins"
---

# Agent Plugins

**Web-based discovery for AI agent plugins.** Browse curated plugins from official and community providers, build your stack, and install it with one script. The badges below show the live counts from the daily catalog build.

**[Browse all plugins →](https://dmgrok.github.io/agent-plugins/)**

---

## How It Works

Plugins already live on marketplaces — you just need to find the right ones. This site organizes them around your role and real activities so you can see exactly what coverage you'd get.

1. **Pick your persona** — Web Dev, DevOps, Data Scientist, Security Engineer, and more
2. **Build a stack** — see which of your activities have plugin coverage (Capability Map), add plugins to your stack
3. **Install** — copy the install script and paste it into your terminal

### Install a single plugin

Add this catalog as a Claude Code marketplace once:

```bash
claude plugin marketplace add https://cdn.jsdelivr.net/gh/dmgrok/agent-plugins@main/catalog.json
```

Then every plugin has a copy button. The command is:

```bash
claude plugin install <plugin-name>
```
