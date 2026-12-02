---
repo: "cleura/olx-utils"
name: "olx-utils"
description: "Tools facilitating the creation of Open edX courseware in the Open Learning XML (OLX) format"
readmeQualityOk: true
url: "https://github.com/cleura/olx-utils"
language: "JavaScript"
languages: ["JavaScript", "CSS"]
languagePcts: [57, 20]
stars: 9
forks: 6
openIssues: 3
closedIssues: 8
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2016-09-07T13:44:05Z"
lastCommitAt: "2026-12-02T09:24:32Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 69
undervaluedScore: 51
maintainers: ["fghaas"]
openGraphImageUrl: "https://opengraph.githubassets.com/572ea4769fc66e2c9558a6e85c470f8e989a54a38316efc0efc33e4ad4761879/cleura/olx-utils"
---

This repository was previously hosted under the `hastexo` GitHub organization, and moved to `cleura` in December 2025 as part of a routine repository consolidation.

# OLX Utilities

A set of tools to facilitate courseware development using the [Open Learning XML](http://edx.readthedocs.io/projects/edx-open-learning-xml/en/latest/) (OLX) format.

OLX is sometimes tediously repetitive, and this package enables courseware authors to apply the [DRY](https://en.wikipedia.org/wiki/Don%27t_repeat_yourself) principle when writing OLX content.
It allows you to create templates (using [Mako](http://www.makotemplates.org/)), which in turn enable you to

- define OLX fragments only once, to reuse them as often as you want (this comes in very handy in using the [stackamole XBlock](https://github.com/cleura/stackamole-xblock)),
- write courseware content in [Markdown](https://en.wikipedia.org/wiki/Markdown),
- do anything else you would like to do using your own plugins.

## Install

Install the `olx-utils` package from PyPI:

```bash
pip install olx-utils
```
