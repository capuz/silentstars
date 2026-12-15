---
repo: "juraj-blahunka/skills"
name: "skills"
description: "Personal agent skills"
readmeQualityOk: true
url: "https://github.com/juraj-blahunka/skills"
language: "Python"
languages: ["Python"]
languagePcts: [92]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-06T14:20:21Z"
lastCommitAt: "2026-12-15T12:16:47Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 78
undervaluedScore: 38
maintainers: ["juraj-blahunka"]
openGraphImageUrl: "https://opengraph.githubassets.com/948e7894ed9a6494610bf7b86441f7dc4a4edeffaf4fe28fe282b32136fe3f71/juraj-blahunka/skills"
---

# skills

Personal agent skills.

Each skill lives in its own directory with a `SKILL.md`.
Install them into Claude Code with:

```sh
./install.sh
```

It removes every symlink in `~/.claude/skills` that points into this repo, then symlinks each skill directory there.
Re-run it after adding, renaming or deleting a skill.
Set `CLAUDE_SKILLS_DIR` to install somewhere else.

| Skill | Purpose |
|---|---|
| `app-store-launch` | Take an iOS or macOS app to its first App Store submission: release pipeline, listing and ASO, website, store media, crash reports, first launch, submit |
| `ask-neon` | Ask Gemini 4 Neon through OpenRouter, capped at USD 0.05 a call |
| `create-image` | Generate or edit an image through OpenRouter, FLUX 3 Klein at about 2 MP by default |
| `focus` | Do only the one task asked, with the smallest change; manual only (`/focus`) |
| `gpt-review` | Independent GPT code review, returned verbatim |
| `herdr` | Work inside Herdr through `hc` and `herdr-app` |
| `manager` | Run a queue of work through Herdr agents: plan, build, self-review and GPT review, fixes, merge; reads the repo's `MANAGER.md`; manual only (`/manager`) |
