---
repo: "natolambert/colloquium"
name: "colloquium"
description: "A markdown native slides tool for academics building with agents."
readmeQualityOk: true
url: "https://github.com/natolambert/colloquium"
homepage: "https://natolambert.github.io/colloquium/"
language: "Python"
languages: ["Python"]
languagePcts: [81]
topics: ["education", "slides"]
stars: 441
forks: 30
openIssues: 1
closedIssues: 8
watchers: 3
contributors: 11
recentReleases: 3
createdAt: "2026-02-22T19:24:54Z"
lastCommitAt: "2026-12-08T18:03:32Z"
lastReleaseAt: "2026-11-29T20:22:05Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 35
maintainers: ["natolambert", "albertlieyingadrian", "mufeez-amjad"]
openGraphImageUrl: "https://opengraph.githubassets.com/85de48a53dd24bba6b2989db210f970f55defb5c7bef64cfb0b0777860124a30/natolambert/colloquium"
---

# Colloquium

Markdown-based slide creation tool for research talks. Git-friendly, AI-drivable, single-file HTML output.

**[Docs](https://natolambert.github.io/colloquium/)** · **Core Examples ([RLHF Book Course](https://rlhfbook.com/course), [Nathan's Talks](https://natolambert.com/slides))** · **[PyPI](https://pypi.org/project/colloquium/)**

## Install

Colloquium uses [uv](https://docs.astral.sh/uv/) for fast, reliable Python package management.

```bash
uv tool install colloquium
# or inside a project
uv pip install colloquium
```

For development:

```bash
git clone https://github.com/natolambert/colloquium.git
cd colloquium
uv pip install -e ".[dev]"
```

## Quick Start

Create a markdown file:

```markdown
---
title: "My Talk"
author: "Jane Doe"
date: "2026-02-22"
---

# My Talk

Jane Doe

---

## Key Results

- Finding one
- Finding two

---

## Conclusion

Thanks for listening!
```

Build it:
