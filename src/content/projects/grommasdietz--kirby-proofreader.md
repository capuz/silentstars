---
repo: "grommasdietz/kirby-proofreader"
name: "kirby-proofreader"
description: "Typographic suggestions for Kirby CMS"
readmeQualityOk: true
url: "https://github.com/grommasdietz/kirby-proofreader"
language: "PHP"
languages: ["PHP"]
languagePcts: [80]
topics: ["kirby", "kirby-cms", "kirby-plugin"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-05-08T13:24:06Z"
lastCommitAt: "2026-11-30T12:38:51Z"
lastReleaseAt: "2026-05-13T11:45:42Z"
status: "thriving"
tags: []
healthScore: 89
undervaluedScore: 48
maintainers: ["jakobgrommas", "viktoriadietz", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1232987424/bdaa9e0a-a372-41fe-a9e2-ebce304178f0"
---

# Kirby Proofreader

Kirby Proofreader adds a Panel button on Kirby CMS for reviewing typographic corrections in content views before applying them. Field changes are saved to Kirby's changes version, title fixes use Kirby's native title action and save immediately.

## Requirements

- Kirby 6
- PHP 8.3+

For Kirby 5, use version 1.x.

## Installation

```bash
composer require grommasdietz/kirby-proofreader
```

> **Tip**
>
> For a manual install, download the **Source code (zip)** archive of an immutable GitHub release tag and copy it to `site/plugins/kirby-proofreader`.

## Quickstart

Add the button to a page, site, file, user or custom area blueprint:

```yaml
buttons:
  proofreader: true
  languages: true
  status: true
  settings: true
```

See [usage](https://github.com/grommasdietz/kirby-proofreader/blob/HEAD/docs/usage/index.md) for rule configuration, language-aware corrections, protected spans and CLI review/fix commands.

Numeric ranges, word dashes and dimensions can use separate language-owned
spacing settings. See the [language configuration and upgrade notes](https://github.com/grommasdietz/kirby-proofreader/blob/HEAD/docs/usage/index.md#language-definitions).
