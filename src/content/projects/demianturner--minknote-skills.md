---
repo: "demianturner/minknote-skills"
name: "minknote-skills"
description: "Installable agent skills for MinkNote workflows"
readmeQualityOk: true
url: "https://github.com/demianturner/minknote-skills"
homepage: "https://muse23.com/apps/minknote/"
language: "Python"
languages: ["Python"]
languagePcts: [89]
stars: 9
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-08-23T17:07:45Z"
lastCommitAt: "2026-12-29T23:04:16Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 33
maintainers: ["demianturner"]
openGraphImageUrl: "https://opengraph.githubassets.com/82fd7c639d6edc986939db0e3567303103fcb758e18dd44637f8f0429aa8e847/demianturner/minknote-skills"
---

# MinkNote Skills

Installable agent skills for MinkNote workflows.

- **[mink-publish-blog-post](#mink-publish-blog-post)**: publish a MinkNote article as a Jekyll blog post.
- **[mink-publish-documentation](#mink-publish-documentation)**: publish a MinkNote journal folder as a Jekyll docs section.
- **[mink-download-reddit-posts](#mink-download-reddit-posts)**: import Reddit bookmarks from Raindrop as MinkNote notes.
- **[mink-publish-features](#mink-publish-features)**: publish MinkNote's feature write-ups to the MinkNote website.

## Install

The installer copies skills into an agent's skills folder. Choose the agent with
`--agent`:

| Agent | Installs to |
| --- | --- |
| `codex` (default) | `~/.codex/skills` |
| `claude` | `~/.claude/skills` |
| `cursor` | `.cursor/skills` in the current directory |

Install a specific skill into Codex:

```bash
npx github:demianturner/minknote-skills install <skill> --agent codex
```

Install it into Claude Code:

```bash
npx github:demianturner/minknote-skills install <skill> --agent claude
```

Install it for several agents at once by separating them with commas:
