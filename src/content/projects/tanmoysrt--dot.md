---
repo: "tanmoysrt/dot"
name: "dot"
description: "Collection of skills"
readmeQualityOk: true
url: "https://github.com/tanmoysrt/dot"
language: "Python"
languages: ["Python"]
languagePcts: [82]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-26T12:26:36Z"
lastCommitAt: "2026-12-13T18:15:45Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 79
undervaluedScore: 45
maintainers: ["tanmoysrt"]
openGraphImageUrl: "https://opengraph.githubassets.com/70975e748f1c9ebe98a881fd5349d0cefb88841e1c8bc4f0ec992e2f2a1d177a/tanmoysrt/dot"
---

# dot

dot is a pack of 32 skills for Claude Code, Codex and pi. Skills give the agent steps for tasks such as code review, bug checks and design.

Use dot to get evidence before a fix. Get a proposal before a design change. Run checks before you ship. The shared [principles](https://github.com/tanmoysrt/dot/blob/HEAD/principles.md) set these rules.

## Install

Clone the repo:

```sh
git clone https://github.com/tanmoysrt/dot.git "$HOME/dot"
```

Choose an agent below. Claude Code hooks and dotkit need Python 3.11 or later.

**Claude Code**

```sh
claude plugin marketplace add "$HOME/dot"
claude plugin install dot@dot
```

**Codex**

```sh
mkdir -p "$HOME/.codex/skills"
for skill in "$HOME/dot/skills/"*; do ln -sfn "$skill" "$HOME/.codex/skills/"; done
```

**pi**

Add the absolute path to `dot/skills` to the `skills` list in `~/.pi/agent/settings.json`. For example, use `/home/alex/dot/skills`. Then run `/reload`.

## Start with one task

Start a new session in your project. Choose a skill or name one directly:
