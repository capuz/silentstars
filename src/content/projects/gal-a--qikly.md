---
repo: "gal-a/qikly"
name: "qikly"
description: "Generates a test suite from acceptance criteria, then converges code against it with an agent that never sees those criteria."
readmeQualityOk: true
url: "https://github.com/gal-a/qikly"
homepage: "https://www.qikly.com/"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["acceptance-criteria", "ai-agents", "llm", "pytest", "python", "qa", "test-generation", "automated-testing", "code-testing", "mcp"]
stars: 44
forks: 26
openIssues: 6
closedIssues: 31
watchers: 0
contributors: 23
recentReleases: 0
createdAt: "2026-09-06T16:33:13Z"
lastCommitAt: "2026-12-27T07:47:57Z"
lastReleaseAt: "2026-09-13T21:39:56Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "community_hub", "fork_magnet"]
healthScore: 96
undervaluedScore: 45
maintainers: ["gal-a", "Dev-iL", "ziv-shapira"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1359327624/c16ebc5c-5189-4e01-ace7-db22501ab040"
discussionCount: 21
---

# qikly

[Website](https://qikly.com) · [Start here](https://github.com/gal-a/qikly#start-here) · [Use it from your agent](https://github.com/gal-a/qikly#use-it-from-your-coding-agent) · [What it has caught](https://github.com/gal-a/qikly#examples-of-what-qikly-has-actually-caught) · [Where it fits today](https://github.com/gal-a/qikly#where-it-fits-today) · [Full guide](https://github.com/gal-a/qikly/blob/main/docs/GUIDE.md) · [Privacy](https://github.com/gal-a/qikly#privacy)

**Find out what your tests miss.** Free, no key, about 30 seconds, from your
project's root folder, pointed at any module of yours that has tests:

```
pip install qikly
qikly --score your_module.py
```

If your tests already run in a uv project, you can skip the install step.
Run `uv run --no-sync --with qikly qikly --score your_module.py`.
[More ways to run qikly with uv](https://github.com/gal-a/qikly/blob/main/docs/GUIDE.md#installing-with-uv).
