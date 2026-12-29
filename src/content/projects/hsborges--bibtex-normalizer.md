---
repo: "hsborges/bibtex-normalizer"
name: "bibtex-normalizer"
description: "Bibtex Normalizer - Normalizing BibTeX entries to a common format"
readmeQualityOk: true
url: "https://github.com/hsborges/bibtex-normalizer"
homepage: "https://hsborges.github.io/bibtex-normalizer"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["bibtex", "latex", "normalize", "tool", "web", "linter"]
stars: 21
forks: 3
openIssues: 0
closedIssues: 57
watchers: 2
contributors: 3
recentReleases: 2
createdAt: "2016-12-19T13:41:53Z"
lastCommitAt: "2026-12-29T13:52:26Z"
lastReleaseAt: "2026-12-29T13:52:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 100
undervaluedScore: 72
maintainers: ["hsborges", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/76865514/e811bd73-945f-4af8-b934-80cf6e42abbe"
---

# BibTeX Normalizer

A web app that checks BibTeX entries for problems and rewrites them in one consistent format. There is nothing to install, and your references stay in the browser unless you ask to [search for missing fields](#privacy). It also runs from the [command line](#command-line) and as a [skill for coding agents](#agent-skill).

**[Open the app](https://hsborges.github.io/bibtex-normalizer)**

## Example

Before:

```bibtex
@Article{borges2019developers,
  title="How do developers promote open source projects on GitHub?",
  author={Hudson Silva Borges and Marco Tulio Valente},
  journal={Computer}, pages={27--33},
  year={2019},
  Volume="52", number={8}
}
```

After:

```bibtex
@article {borges2019developers,
  author       = { Borges, Hudson Silva and Valente, Marco Tulio },
  title        = { How do developers promote open source projects on {GitHub}? },
  journal      = { Computer },
  year         = 2019,
  volume       = 52,
  number       = 8,
  pages        = { 27--33 }
}
```
