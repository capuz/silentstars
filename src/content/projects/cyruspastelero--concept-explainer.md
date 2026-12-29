---
repo: "cyruspastelero/concept-explainer"
name: "concept-explainer"
description: "Explain any repo, PR, proposal, migration, incident or concept as one guided, interactive page: diagrams first, every claim cited. An agent skill with a zero-dependency CLI."
readmeQualityOk: true
url: "https://github.com/cyruspastelero/concept-explainer"
homepage: "https://cyruspastelero.github.io/concept-explainer/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [89]
topics: ["agent-skills", "ai-agents", "architecture", "claude-code", "code-review", "codebase", "developer-experience", "documentation", "onboarding", "sequence-diagram"]
stars: 5
forks: 1
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-10-25T14:57:46Z"
lastCommitAt: "2026-12-29T13:50:18Z"
lastReleaseAt: "2026-12-29T13:51:51Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 81
undervaluedScore: 60
maintainers: ["cyruspastelero"]
openGraphImageUrl: "https://opengraph.githubassets.com/de29269fa4c621c78809d5272f9431640e6121436506c7d70a399ec440d43abb/cyruspastelero/concept-explainer"
---

&nbsp;·&nbsp;
  &nbsp;·&nbsp;

**Why can you see a new task before your teammate gets the email?**
[Follow the task in the demo](https://cyruspastelero.github.io/concept-explainer/examples/taskflow.html#flows).
Then [explore the map](https://cyruspastelero.github.io/concept-explainer/examples/taskflow.html#map)
or [see how the task is stored](https://cyruspastelero.github.io/concept-explainer/examples/taskflow.html#data).

## Quick start

You need Git, Node.js 18.3 or newer, and a coding agent that can read files and run Node.
The CLI has no npm dependencies.

### 1. Clone the skill

```sh
git clone https://github.com/cyruspastelero/concept-explainer.git ~/concept-explainer
```

### 2. Connect your agent

**Codex, Cursor, Gemini CLI and other agents** can read the skill directly. Include this line in your first prompt.

> Read `~/concept-explainer/SKILL.md` and use it for this lesson.

**Claude Code** users can link the skill and its rule into `~/.claude` with a [one-time install](https://github.com/cyruspastelero/concept-explainer/blob/HEAD/docs/commands.md#what-install-does).

```sh
node ~/concept-explainer/bin/concept-explainer.mjs install
```
