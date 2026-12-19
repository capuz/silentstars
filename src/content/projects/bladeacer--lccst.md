---
repo: "bladeacer/lccst"
name: "lccst"
description: "Swarming your messy diffs before they reach production."
readmeQualityOk: true
url: "https://github.com/bladeacer/lccst"
language: "TypeScript"
languages: ["TypeScript", "Python"]
languagePcts: [51, 37]
topics: ["git", "code-quality", "conventional-commits", "agent-skills", "mcp-server"]
stars: 10
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-06-18T14:02:03Z"
lastCommitAt: "2026-12-19T09:00:50Z"
lastReleaseAt: "2026-11-11T14:34:57Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 55
maintainers: ["bladeacer"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1273421043/d91aaaec-5935-4cc5-9929-229c92a4bd28"
---

# lccst (Locust)

lccst groups changed files into verified, atomic Git commits. It keeps each
commit focused on one domain and runs the project tests before the commit.

> "Swarming your messy diffs before they reach production."

jh is a separate skill that plans work in `PLAN.md`, implements the planned
items, and suggests versions and commit messages. Use jh alone when you need
bounded planning. See the [jh repository](https://github.com/bladeacer/jh).
Use both skills when you need planning and verification in one loop.

## Quick start

lccst works in two modes. Load `SKILL.md` as a bare skill, or connect the MCP
server. Both modes use the same eleven commands.

Copy `SKILL.md` into the skill folder for your harness, then start the harness:

| Harness | Action |
| --- | --- |
| DeepSeek Harness | `dsh tui`, then use `/lccst` |
| Claude Code | `claude`, then use `/lccst` |
| Hermes | `hermes`, then use `/lccst` |
| OpenCode v1 or v2 | `opencode`, then use `/lccst` |
| Pi | `pi`, then use `/skill:lccst` |
