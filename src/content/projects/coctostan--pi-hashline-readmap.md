---
repo: "coctostan/pi-hashline-readmap"
name: "pi-hashline-readmap"
description: "A unified pi-coding-agent extension combining hash-anchored file editing with structural code maps"
readmeQualityOk: true
url: "https://github.com/coctostan/pi-hashline-readmap"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [95]
stars: 110
forks: 22
openIssues: 2
closedIssues: 44
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-28T20:49:22Z"
lastCommitAt: "2026-12-22T20:15:43Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 98
undervaluedScore: 41
maintainers: ["coctostan"]
openGraphImageUrl: "https://opengraph.githubassets.com/6c72a34a43b0477cce7ff06081ac1c22abaec86c2f46fe76c408ed3eb3abfb49/coctostan/pi-hashline-readmap"
discussionCount: 0
---

# pi-hashline-readmap

Upgrade Pi's local coding workflow with hash-anchored reads and edits, structural navigation, and safer file exploration.

`pi-hashline-readmap` replaces Pi's `read`, `edit`, `grep`, `write`, `ls`, and `find`; adds enhanced `ast_search`; retains deprecated optional `nu`; and strips ANSI codes from `bash` output, adding hints toward the dedicated tools. `ls` and `find` are deferred: registered and callable from codemode, but not declared to the model until you name them (`--tools +ls,+find`) or `tool_search` loads them, since measured against bash they did not earn their context ([tool cost](https://github.com/coctostan/pi-hashline-readmap/blob/HEAD/docs/tool-cost.md)).

Bundled `nu` is deprecated but retained. It stays available for at least one published deprecation release; removal requires a separately announced breaking release after migration-example verification and the removal checklist pass. See [Nu deprecation and migration](https://github.com/coctostan/pi-hashline-readmap/blob/HEAD/docs/nu-deprecation.md).

## Install

```bash
pi install npm:pi-hashline-readmap
```
