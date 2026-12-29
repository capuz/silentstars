---
repo: "bromso/singularskills"
name: "singularskills"
description: "A repository that adds an agentic skills framework, with a meta prompting processes. Inspired by \"Superpowers\", \"Get shit done\" & \"Github Speckit\", but not just for development or design; but for all aspect within the digital production cycle."
readmeQualityOk: true
url: "https://github.com/bromso/singularskills"
homepage: "https://bromso.github.io/singularskills/"
language: "TypeScript"
languages: ["TypeScript", "MDX"]
languagePcts: [50, 29]
topics: ["claude-agent", "claude-code", "claude-code-plugin", "claude-skills", "context-design", "context-engineering", "meta-prompting", "spec-driven-design", "spec-driven-development", "mcp"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-04-22T09:10:35Z"
lastCommitAt: "2026-12-29T00:12:35Z"
lastReleaseAt: "2026-04-24T11:14:59Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 81
undervaluedScore: 55
maintainers: ["bromso", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/7d9e75fc678147c29cfd6b659d221fa8a09aad76c1e5d4d97a05d34f07edb096/bromso/singularskills"
---

# singularskills

One pack of agent skills for digital production work: **340 skills across 21 domains**, from design and research to legal, security and accounting. Each skill is a plain `SKILL.md` folder that any agent supporting the Agent Skills format can load.

What you get:

- **Skills**: one folder per task (`design-empathize`, `development-plan`, ...). Each says what it needs first, what it does step by step, and where it writes its result.
- **Workflows**: one YAML file per workflow (`workflows/design.yml`, `workflows/launch-product.yml`, ...) that puts skills into ordered phases. The `workflow` skill runs one phase at a time and stops for your approval at every boundary.
- **Gates**: a skill whose phase needs earlier results checks that they exist before it writes (its `scripts/gate.sh`, plus a write hook in Claude Code). Pass `--skip-checks` to go ahead anyway; the skip is recorded.
- **Run log**: every started run, approved phase and skipped gate is one line in `.singularskills/log.jsonl`, so you, your team and the `singular-status` skill can see where each project stands.
