---
repo: "KilimcininKorOglu/cli-tweaks"
name: "cli-tweaks"
description: "A collection of hooks and skills for Factory Droid and Claude Code that add planning automation, persistent memory, smart commits, and more. Drop them into your home directory and they work out of the box."
readmeQualityOk: true
url: "https://github.com/KilimcininKorOglu/cli-tweaks"
language: "JavaScript"
languages: ["JavaScript", "Python"]
languagePcts: [59, 28]
stars: 14
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-03T17:46:22Z"
lastCommitAt: "2026-12-26T10:27:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 52
maintainers: ["KilimcininKorOglu"]
openGraphImageUrl: "https://opengraph.githubassets.com/32f93ced241d873497157dc5b2800d55d37e0055de3ade317997846c7964663f/KilimcininKorOglu/cli-tweaks"
---

# cli-tweaks

[Türkçe](https://github.com/KilimcininKorOglu/cli-tweaks/blob/HEAD/README.tr.md)

41 skills for Claude Code: planning, code checks, performance, web, mobile, CI and more.

## Installation

Run these commands in Claude Code:

```
/plugin marketplace add KilimcininKorOglu/cli-tweaks
/plugin install cli-tweaks@cli-tweaks
```

Then call a skill with the plugin prefix, for example `/cli-tweaks:bug-report`.

### Cloud sessions

Cloud sessions load the plugins of your claude.ai account. Open [claude.ai/customize/plugins](https://claude.ai/customize/plugins), select **Add > Add marketplace**, enter `KilimcininKorOglu/cli-tweaks` and add the `cli-tweaks` plugin. Claude Code on your machine also loads it when you use the same account.

### Updates

Auto-update is off when you add the marketplace in Claude Code, and on when you add it on claude.ai. To turn it on, run `/plugin`, open **Marketplaces**, select `cli-tweaks` and turn on auto-update.

To update by hand, run these commands in a terminal, then `/reload-plugins` in Claude Code:

```bash
claude plugin marketplace update cli-tweaks
claude plugin update cli-tweaks@cli-tweaks
```
