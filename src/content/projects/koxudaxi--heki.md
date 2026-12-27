---
repo: "koxudaxi/heki"
name: "heki"
description: "A Python static checker for side effects, mutations, and the architecture rules you declare, across calls. Written in Rust."
readmeQualityOk: true
url: "https://github.com/koxudaxi/heki"
homepage: "https://heki.koxudaxi.dev"
language: "Rust"
languages: ["Rust"]
languagePcts: [94]
topics: ["checker", "cli", "lint", "linter", "lsp", "python", "semantic-analysis", "typing"]
stars: 10
forks: 1
openIssues: 333
closedIssues: 899
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-19T18:03:00Z"
lastCommitAt: "2026-12-27T07:44:23Z"
lastReleaseAt: "2026-11-23T23:52:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 95
undervaluedScore: 59
maintainers: ["koxudaxi", "github-actions[bot]", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/93d829d6d7e17e7cf830c8836cf719143cecf8843cb8ee6e713d330b3cb6e4f8/koxudaxi/heki"
fundingLinks: ["GITHUB:https://github.com/koxudaxi"]
---

# heki

heki (壁, Japanese for "wall") is a static checker for Python that follows calls, values and imports
across files. Run it next to Ruff, which checks one file at a time, and a type checker, which checks
types and signatures. heki reports the bugs that take two files to see and the changes that cross a
boundary your project declares. It is written in Rust, never runs your code, and checks a
100,000-line project in about a second.

`uvx heki check` needs no configuration. `heki check --since origin/main` fails a pull request only
on what it adds: a new bug across files, a crossed boundary, or a new `# type: ignore` or `# noqa`.

📚 [Documentation](https://heki.koxudaxi.dev/) · 🚀 [Getting started](https://heki.koxudaxi.dev/getting-started/) · 📏 [Rules](https://heki.koxudaxi.dev/rules/) · 📜 [Contracts](https://heki.koxudaxi.dev/contracts/) · 🤖 [Coding agents](https://heki.koxudaxi.dev/coding-agents/)

## What it finds

### A cached result changed in another file

```python
# app/config.py
from functools import lru_cache

@lru_cache(maxsize=64)
def base_headers(region: str) -> dict[str, str]:
    return {"Accept": "application/json", "X-Region": region}
```
