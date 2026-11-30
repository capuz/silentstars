---
repo: "iurysza/agent-skills"
name: "agent-skills"
description: "Shareable skills for clankers"
readmeQualityOk: true
url: "https://github.com/iurysza/agent-skills"
language: "HTML"
languages: ["HTML", "Python", "JavaScript"]
languagePcts: [38, 24, 23]
topics: ["agent-skills", "ai-agents", "developer-tools"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-17T18:13:34Z"
lastCommitAt: "2026-11-30T15:19:20Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 17
maintainers: ["iurysza", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/b27d57939a4b0186aa89a2dfcc2fe542364f6bea19c64ffd06fd6f17b47544e6/iurysza/agent-skills"
---

# Skills

Skills I use with coding agents for engineering, design, writing, and media. Every skill works on its own.

## Install

```bash
npx skills@latest add iurysza/agent-skills
# or
gh skill install iurysza/agent-skills --all --agent universal --scope user
```

Install one skill by name:

```bash
npx skills@latest add iurysza/agent-skills --skill better-ui
# or
gh skill install iurysza/agent-skills better-ui --agent universal --scope user
```

Use any skill name from the list below. Installs follow `main`. There are no versioned releases.

## Use in a repo

To install the whole catalog on a cloud box or CI runner, run:

```bash
curl -fsSL https://raw.githubusercontent.com/iurysza/agent-skills/main/scripts/bootstrap.sh | bash
```

It writes to `~/.agents/skills`, `~/.cursor/skills`, `~/.claude/skills` and `~/.codex/skills`. It does not write into the repo. Set `AGENT_SKILLS_REF` to pin a ref.

## Category metadata

Each skill sets one `metadata.category`, such as `development`, `visual-media` or `writing-style`. Launchers can use it to group skills.
