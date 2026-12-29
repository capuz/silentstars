---
repo: "sx4im/paternity"
name: "paternity"
description: "A paternity test for code. Finds out whether a \"clean-room\" or AI rewrite was derived from another project, even in a different programming language, and shows the evidence."
readmeQualityOk: true
url: "https://github.com/sx4im/paternity"
homepage: "https://sx4im.github.io/paternity/"
language: "Rust"
languages: ["Rust"]
languagePcts: [87]
topics: ["agent-skills", "ai-generated-code", "claude-code", "clean-room", "cli", "code-clone-detection", "code-comparison", "code-similarity", "cross-language", "github-action"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-12-29T10:16:36Z"
lastCommitAt: "2026-12-29T13:41:10Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 80
undervaluedScore: 49
maintainers: ["claude", "sx4im"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1516436376/b5a99076-aad4-497a-abec-0b1647dc2566"
---

A paternity test for code. It finds out whether a project was derived from another one, even if a person or an AI rewrote it in a different
programming language, and shows the evidence.

```
npx paternity mapbox/earcut mapbox/earcut.hpp
```

Each line is something rare that a project contains: a name, a message, the wording of a comment, the steps inside a function. Blue
lines are in both projects.

You can also try it [in the browser](https://sx4im.github.io/paternity/). It needs no account and no API key, it asks no AI, and
it uploads nothing.

## What it is for

### Somebody published "your library, rewritten in Rust"

They say it is a clean-room rewrite. An agent can translate a project in a weekend, and plagiarism checkers mostly compare files in the
same language. paternity compares any two of about 50 languages, and every claim it makes has a file and a line on both sides:
