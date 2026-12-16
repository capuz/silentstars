---
repo: "holisticbiscuit/delusion"
name: "delusion"
description: "Ask for 10x. Land 100x. A Claude Code skill that turns your goal into an absurd, measurable target, then reports honestly what it achieved."
readmeQualityOk: true
url: "https://github.com/holisticbiscuit/delusion"
language: "Python"
languages: ["Python", "JavaScript"]
languagePcts: [74, 26]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-13T18:39:30Z"
lastCommitAt: "2026-12-16T01:01:30Z"
lastReleaseAt: "2026-12-16T01:01:40Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 80
undervaluedScore: 40
maintainers: ["holisticbiscuit"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1495373679/0c8d335f-86cf-4617-bce1-5a35961321a2"
---

A Claude Code skill that turns your goal into an absurd, measurable target,
works until it gets there, and then tells you honestly what it actually achieved.

## Install

**Claude Code**

```
/plugin marketplace add holisticbiscuit/delusion
/plugin install delusion@delusion
```

**Codex**

```
codex plugin marketplace add holisticbiscuit/delusion
codex plugin add delusion@delusion
```

**Any other agent:** Copilot CLI, Gemini CLI, Cursor, Windsurf, Cline, Devin, Grok,
Kimi, Qoder, OpenCode, Goose, Kiro and anything that reads `AGENTS.md`:
see [INSTALL.md](https://github.com/holisticbiscuit/delusion/blob/HEAD/INSTALL.md). Or `npx skills add holisticbiscuit/delusion`.

Then:

```
/delusion:delusion make parse_log() 10x faster
```

(Installed manually instead of as a plugin? Then it's just `/delusion`.)

It also starts on its own when you say things like "go big", "100x", "as fast as possible" or "max effort",
and tells you when it does.
