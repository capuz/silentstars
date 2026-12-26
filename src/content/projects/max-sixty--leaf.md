---
repo: "max-sixty/leaf"
name: "leaf"
description: "Explorable plans, reviews and designs, composed by your agent and revised live as you think them through"
readmeQualityOk: true
url: "https://github.com/max-sixty/leaf"
homepage: "https://leaf.page/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [72]
topics: ["agents", "antigravity", "claude-code", "codex", "developer-tools", "generative-ui", "html"]
stars: 10
forks: 3
openIssues: 23
closedIssues: 2046
watchers: 2
contributors: 5
recentReleases: 0
createdAt: "2026-07-24T16:57:56Z"
lastCommitAt: "2026-12-26T20:14:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 56
maintainers: ["max-sixty", "leaf-agent", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/28620adae5740833d1819e58f3578b007e6fcd5130f769b3907d277c81fa5c8a/max-sixty/leaf"
---

> **Early days, not yet officially launched, but ready to experiment with.**

**A living page between you and your agent**

Explorable plans, reviews and designs, composed by your agent and revised live as you
think them through. Leaf works with Claude Code, Codex and Antigravity.

[Try it on the home page](https://leaf.page/): comment on a sentence there, and a small
demo agent revises your own copy in about 15 seconds.

- Comment on a sentence, pick an option or rewrite a draft, and your agent acts on it.
- Leaf runs on your machine, with no account, hosted service or telemetry. Pages stay
  there after you quit, and your agent opens them again when you ask.

## Install

Leaf needs macOS, Linux, or WSL 2 on Windows, with
[Bun](https://bun.sh/docs/installation) 1.4.5 or later. In Claude Code 2.1.301 or
later:

```
/plugin install leaf --marketplace max-sixty/leaf
```

In Codex:

```
mkdir -p ~/.codex/leaf && curl -fL https://github.com/max-sixty/leaf/archive/refs/heads/main.tar.gz | tar xz --strip-components 1 -C ~/.codex/leaf leaf-main &&
codex plugin marketplace add ~/.codex/leaf &&
codex plugin add leaf@leaf
```
