---
repo: "Brusdeylins/ppt-skill"
name: "ppt-skill"
description: "Deterministic PowerPoint (PPTX) tooling for LLM agents — pptc CLI: template-aware creation and editing with atomic, schema-validated operations"
readmeQualityOk: true
url: "https://github.com/Brusdeylins/ppt-skill"
language: "JavaScript"
languages: ["JavaScript", "TypeScript"]
languagePcts: [55, 45]
stars: 7
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-06-11T19:15:38Z"
lastCommitAt: "2026-12-01T09:09:07Z"
lastReleaseAt: "2026-06-12T23:06:05Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 82
undervaluedScore: 52
maintainers: ["Brusdeylins", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/820da1f5060c857bd95ba9e2fbef97b78af1b6acd916161cce9a5909ff3628eb/Brusdeylins/ppt-skill"
---

# pptc

**Deterministic PowerPoint (PPTX) CLI for LLM agents.**

`pptc` creates and edits PowerPoint presentations from the command line --
template-aware, schema-validated and atomic. It is designed to be driven by an
LLM agent (e.g. a Claude Code skill): every command emits exactly one JSON
envelope on stdout, every failure has a stable error code and exit code, and
every write either fully applies or leaves the file byte-identical.

```
$ pptc state deck.pptx --level summary
{
  "ok": true,
  "cmd": "state",
  "file": "/work/deck.pptx",
  "rev": "27d7f5a4ea5a",
  "result": { "slideCount": 4, "slides": [ ... ] }
}
```

## Why

Building PPTX files through ad-hoc scripting is fragile for agents: shell
quoting mangles JSON, slide indices shift when users edit between turns,
half-applied edits corrupt decks, and errors arrive as prose. `pptc` fixes
these structurally:
