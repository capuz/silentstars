---
repo: "smileformylove/XScientist"
name: "XScientist"
description: "Turn ideas into autonomous research with Git-like evidence histories—inspectable, reproducible, and reversible."
readmeQualityOk: true
url: "https://github.com/smileformylove/XScientist"
homepage: "https://pypi.org/project/xscientist/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-for-science", "ai-scientist", "autonomous-research", "llm-agents", "open-science", "python", "reproducible-research", "research-agent", "research-provenance", "scientific-discovery"]
stars: 132
forks: 5
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 2
createdAt: "2026-04-23T03:18:37Z"
lastCommitAt: "2026-12-29T05:37:34Z"
lastReleaseAt: "2026-12-13T15:32:31Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 36
maintainers: ["smileformylove"]
openGraphImageUrl: "https://opengraph.githubassets.com/be1e660f732efc98455019e00da87120fa38c029ff4f25e4165360bbf15a860c/smileformylove/XScientist"
---

Bring one idea—even if you do not know models or API keys. XScientist helps
  test it without hiding uncertainty, failed attempts, contrary evidence, or
  the source and time interval behind a video observation.

## Start in three commands

Published `0.1.6` needs Python 3.10+ and Git. This first path uses no model,
API key, Docker, or paid service:

```bash
python -m pip install "xscientist==0.1.6"
xscientist explore ./my-study
xscientist status ./my-study
```

`explore` asks plain-language questions and saves only what you provide;
`status` shows the single highest-priority next action.

> **Version boundary:** Sections explicitly labeled **Published 0.1.6** use the
> PyPI wheel. The rest of this `main` README also documents unreleased protocol
> work and requires a source install:
> `python -m pip install "xscientist @ git+https://github.com/smileformylove/XScientist.git@main"`.
> Development builds identify as later development versions, so they cannot reuse a `0.1.6`
> executor image by mistake. Pin a source commit instead of `main` for
> repeatable research.
