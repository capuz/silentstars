---
repo: "designeraashish/skills"
name: "skills"
description: "Skills for making promo videos and motion design with Claude."
readmeQualityOk: true
url: "https://github.com/designeraashish/skills"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [68, 26]
topics: ["agent-skills", "claude-code", "claude-skills", "motion-design", "video"]
stars: 12
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-06T17:36:40Z"
lastCommitAt: "2026-12-27T10:40:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 16
maintainers: ["designeraashish"]
openGraphImageUrl: "https://opengraph.githubassets.com/ac398e70f70377b89b5b23af1afb33f8a349fe15d0dca9c8bcda485e00ca995a/designeraashish/skills"
---

# Skills For Promo Videos and Motion Design

For designers, founders and marketers who want to turn raw clips into finished promo videos with Claude.

Editing a teaser by hand means hours of cutting, timing and type work for thirty seconds of video. These skills package that editing so you can go from a folder of clips to a finished video in about a minute.

They come out of the videos I make for my own products. When an edit works, I turn it into a skill.

There's also **no-surprise-bills**, for anyone building web apps with Claude Code or Codex: it keeps the agent from running up a cloud bill you didn't expect.

## Install

```bash
npx skills@latest add designeraashish/skills
```

Just one of them:

```bash
npx skills add designeraashish/skills --skill no-surprise-bills
```

Or, in Claude Code, install it as a plugin:

```
/plugin marketplace add designeraashish/skills
/plugin install aashish@designeraashish
```

Plugin skills are namespaced, so you call them as `/aashish:promo-teaser`, `/aashish:theme-switch-transitions` or `/aashish:no-surprise-bills`. Claude still picks them up on its own when your request matches.
