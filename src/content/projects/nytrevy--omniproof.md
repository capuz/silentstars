---
repo: "Nytrevy/omniproof"
name: "omniproof"
description: "Evidence-based verification layer and Agent Skill for AI agents: no task counts as done without proof."
readmeQualityOk: true
url: "https://github.com/Nytrevy/omniproof"
language: "Python"
languages: ["Python"]
languagePcts: [100]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 6
createdAt: "2026-12-10T20:21:10Z"
lastCommitAt: "2026-12-22T20:11:21Z"
lastReleaseAt: "2026-12-22T16:42:41Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 44
maintainers: []
openGraphImageUrl: "https://opengraph.githubassets.com/b58331640c6f9b9378ff009926883c423ad83e6cd4128c912a3ef156c02c98b8/Nytrevy/omniproof"
---

# OMNIPROOF

**A Claude Code skill that finds out what "done" means before the code is written.**

Most agent work that comes back wrong was built well from a wrong guess. OMNIPROOF makes the agent show you its guesses in one short message, while
they still cost one reply to fix.

| 55 real changes to open source projects, Claude Haiku | Without the skill | **With the skill** |
|---|---|---|
| Hidden tests failing (mean per task) | 25.7% | **5.9%** |
| Tasks fully right | 34 of 55 | **46 of 55** |
| Existing tests broken | 1 | **0** |
| Median cost | $0.0117 | **$0.0175** |
| Median time | 48 s | **88 s** |

[What this does and does not show](#benchmark).</sub>

## What it is

click's maintainers asked that `style()` *"no longer silently drop the 256-color index 0 (black)"* and *"now validate color arguments"*. Before touching the code, the agent sent
(a tuning run, shortened):

```
Names: style(text, fg=None, bg=None, ...): signature unchanged.
1. style('x', fg=0)      -> black, no longer dropped
2. style('x', fg=256)    -> ValueError
3. style('x', fg='nope') -> TypeError (as today)
4. style('x', fg='')     -> TypeError
Which lines are wrong, and what did I leave out?
```
