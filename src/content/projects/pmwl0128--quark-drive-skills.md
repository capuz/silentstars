---
repo: "pmwl0128/quark_drive_skills"
name: "quark_drive_skills"
description: "Quark Drive Skills: Pokemon Champions Agent Skills for dex and metagame facts, exact battle calculations, and audited team building. Companion interface: Quark Drive Web."
readmeQualityOk: true
url: "https://github.com/pmwl0128/quark_drive_skills"
homepage: "https://champion.mpan.top"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [51, 24]
topics: ["agent-skills", "ai-agents", "claude-code", "competitive-pokemon", "damage-calculator", "doubles", "i18n", "metagame", "offline-first", "openai-codex"]
stars: 90
forks: 2
openIssues: 0
closedIssues: 0
watchers: 3
contributors: 1
recentReleases: 0
createdAt: "2026-06-25T00:49:15Z"
lastCommitAt: "2026-11-30T12:40:32Z"
lastReleaseAt: "2026-08-05T19:46:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 26
maintainers: ["pmwl0128"]
openGraphImageUrl: "https://opengraph.githubassets.com/4ae21ba89145ccdc22e7f2922f62e5bfe709d031cd84506ec283ac763797e684/pmwl0128/quark_drive_skills"
---

---

Four Agent Skills for Pokémon Champions: dex and metagame lookups, damage calculations, and team building, diagnosis, and SP tuning grounded in data and a defined workflow. Support Singles, Doubles, and names in English, Chinese, and Japanese. Use them with Claude Code, Codex, WorkBuddy, or another agent that can load Agent Skills and run local Python.

## Install

Requires Python 3.10 or later. The calculator uses `quickjs-ng` by default and falls back to Node.js if it is unavailable. Ordinary dex, metagame, and team queries need no other Python packages.

Team-code imports also work in team text inputs and import menus across Web and Console, and in assistant questions and team diagnosis. Enter one public code per import. Operators must configure an independently registered query identity or their own query gateway; setup and optional network dependencies are documented in the [team-code guide](https://github.com/pmwl0128/quark_drive_skills/blob/HEAD/.agents/skills/pokemon-champions-team/references/team-codes.md).

The easiest option is to give an assistant with terminal access this request:
