---
repo: "lezli01/skills"
name: "skills"
description: "Agent skills for Claude Code, Codex, Cursor & more — install with npx skills add lezli01/skills"
readmeQualityOk: true
url: "https://github.com/lezli01/skills"
homepage: "https://lezli01.is-a.dev"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
topics: ["agent-skills", "ai-agents", "claude-code", "claude-skills", "codex", "cursor", "skill-md", "skills"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-16T07:47:13Z"
lastCommitAt: "2026-12-20T09:34:47Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 85
undervaluedScore: 29
maintainers: ["lezli01", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/978e84d27ef5cfbc321508e78751815600c721d28bd8a56483680666e61d598c/lezli01/skills"
discussionCount: 0
---

Reusable <a href="https://agentskills.io">Agent Skills</a> that work in Claude Code, Codex, Cursor, Gemini CLI,<br>
  OpenCode, Copilot, and the rest of the agents supported by the <a href="https://github.com/vercel-labs/skills"><code>skills</code> CLI</a>,<br>
  on Windows, macOS, and Linux.

---

## Quick Start

```bash
npx skills add lezli01/skills
```

The CLI detects the agents you have installed, lets you pick skills, and installs them where each agent looks.

```bash
# List every skill in this repo
npx skills add lezli01/skills --list

# Install one skill
npx skills add lezli01/skills --skill <skill-name>

# Install globally for a specific agent, no prompts
npx skills add lezli01/skills --skill <skill-name> -g -a claude-code -y

# Update everything you installed
npx skills update
```

### As a Claude Code plugin

```
/plugin install lezli01 --marketplace lezli01/skills
```

On Claude Code older than 2.1.275, add the marketplace first:

```
/plugin marketplace add lezli01/skills
/plugin install lezli01@lezli01-skills
```

The plugin bundles every skill in this repo, namespaced as `lezli01:<skill-name>`, and updates with
`/plugin marketplace update lezli01-skills`.
