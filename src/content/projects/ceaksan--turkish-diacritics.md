---
repo: "ceaksan/turkish-diacritics"
name: "turkish-diacritics"
description: "Claude Code plugin that validates Turkish diacritics (ç, ğ, ı, ö, ş, ü) in content files using hunspell-based multi-layer detection"
readmeQualityOk: true
url: "https://github.com/ceaksan/turkish-diacritics"
language: "Python"
languages: ["Python", "Jupyter Notebook"]
languagePcts: [51, 49]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-02-09T23:23:01Z"
lastCommitAt: "2026-12-28T14:43:19Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 80
undervaluedScore: 27
maintainers: ["ceaksan"]
openGraphImageUrl: "https://opengraph.githubassets.com/f92a50b300d9225624c85f3be78e62b302c8c592214019adffcc27624786e1a8/ceaksan/turkish-diacritics"
---

# turkish-diacritics

Claude Code plugin and global hook that validates Turkish diacritics in content files. Catches missing **ç, ğ, ı, ö, ş, ü** characters using hunspell-based multi-layer detection with zero token cost.

## Problem

LLMs (including Claude) drop Turkish diacritics when generating long-form content:

- `ç` becomes `c`, `ğ` becomes `g`, `ı` becomes `i`, `ö` becomes `o`, `ş` becomes `s`, `ü` becomes `u`
- Prompt-level warnings ("use proper Turkish characters") are insufficient
- Manual proofreading is slow, expensive, and error-prone
- Errors are often caught only after publication

This plugin adds a deterministic quality gate that runs after every file edit, providing instant feedback so Claude can self-correct.
