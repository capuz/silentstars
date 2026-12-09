---
repo: "kargnas/skills"
name: "skills"
description: "Personal Agent Skills made by Sangrak"
originalDescription: "Personal Agent Skills made by Sangrak"
descriptionLang: "ko"
readmeQualityOk: true
url: "https://github.com/kargnas/skills"
homepage: "https://kargn.as"
language: "Python"
languages: ["Python"]
languagePcts: [61]
topics: ["agent", "claude-code", "codex", "opencode", "skills", "ai", "vibe-coding"]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-07-16T14:11:37Z"
lastCommitAt: "2026-12-09T17:10:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 44
maintainers: ["kargnas"]
openGraphImageUrl: "https://opengraph.githubassets.com/69da3c136fd344b13399f3155cf3c8d7fa657dd5e403cbebb36d7cb253d6df5a/kargnas/skills"
---

Some of the skills I use in [Claude Code](https://docs.anthropic.com/en/docs/claude-code), Codex, and [OpenCode](https://opencode.ai) are excerpted and posted here.

Each skill is independent, in the standard agent skill structure of `skills/<name>/SKILL.md`.

## Install all skills

Install all skills at once with [`npx skills`](https://github.com/vercel-labs/skills).

```bash
npx -y skills add kargnas/skills --skill '*'
```

To choose the installation targets yourself, use the following command.

```bash
npx -y skills add kargnas/skills
```

If you need a global installation, append `--global` to the end of the command you want.

## Install individual skills

### `ai-ready`

Analyzes the project and organizes `AGENTS.md`, debugging and testing environments, CI, and documentation.

```bash
npx -y skills add kargnas/skills --skill ai-ready
```

### `vscode-ready`

Configures VS Code/Cursor run, debug, task, and settings files that match the project's technology stack.

```bash
npx -y skills add kargnas/skills --skill vscode-ready
```
