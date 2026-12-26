---
repo: "blakecyze/skills"
name: "skills"
description: "Personal libraries for AI coding agents: kanso, mimesis, swarm, flow."
readmeQualityOk: true
url: "https://github.com/blakecyze/skills"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [74, 21]
topics: ["ai", "ai-agents", "ai-tools", "design-pattern", "design-systems", "developer-productivity", "developer-tools", "skill-md", "skill-pack", "skills"]
stars: 11
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 1
createdAt: "2026-09-01T16:11:05Z"
lastCommitAt: "2026-12-26T20:37:02Z"
lastReleaseAt: "2026-11-05T00:48:07Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 82
undervaluedScore: 37
maintainers: ["blakecyze"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac9869628b2589285dfb2e757d0264dc7974039b04411be4a278b417826154d6/blakecyze/skills"
---

# skills

Coding agents work blind. They write an animation without seeing it move, call a page fixed without loading it, and trust a test nobody has watched fail.

These skills give them the missing senses. Most come with a small script that measures the real thing and hands back a few numbers and, where it helps, one picture.

*"The drawer feels glitchy." [flow-motion](https://github.com/blakecyze/skills/blob/HEAD/skills/flow/skills/flow-motion/SKILL.md) pressed Escape 60 ms after opening it, and circled the frame that jumps.*

## Install

```bash
npx skills@latest add blakecyze/skills
```

That works for Claude Code, Codex, Gemini, Cursor, and most other agents. In Claude Code you can use plugins instead, which can update themselves:

```
/plugin marketplace add blakecyze/skills
/plugin install all@cyze
```

For one library, swap `all` for its name: `flow`, `kanso`, `litmus`, `mimesis`, `reel`, `overnight`, `wipe`, `map`, or `vitrine`.

Then talk normally. There are no commands to learn.
