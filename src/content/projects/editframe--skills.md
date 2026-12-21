---
repo: "editframe/skills"
name: "skills"
description: "agentskills for editframe"
readmeQualityOk: true
url: "https://github.com/editframe/skills"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 19
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-01-23T19:40:04Z"
lastCommitAt: "2026-12-21T19:49:18Z"
status: "thriving"
tags: []
healthScore: 80
undervaluedScore: 24
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/236bb7243c526fd0531ff17f78556b9ebc326e303053f3581e19a165b1b51a9b/editframe/skills"
---

# Editframe Skills

Teach your coding agent to compose videos, build editors and integrate the Editframe API. Choose a task below or use the [installation guide](https://editframe.com/getting-started).

## Quick start

From the root of an existing Editframe project, use Node.js 22.20 or later and run the command for your agent. Review any existing Editframe skills before replacing them. These commands install the composition and dev server skills for this project.

**Codex**

```sh
npx skills@1.12.1 add https://editframe.com --project --agent codex --skill editframe-compose-video editframe-dev-server
```

**Claude Code**

```sh
npx skills@1.12.1 add https://editframe.com --project --agent claude-code --skill editframe-compose-video editframe-dev-server
```

Review the installer's file list. Start a new agent session in the project, check that both skills are available and try this prompt.

> Use editframe-compose-video and editframe-dev-server in this project. Change the opening title and show me the local preview. Tell me what you verified. Ask before sending any files or making billable requests.
