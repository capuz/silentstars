---
repo: "zrk222/code-factory"
name: "code-factory"
description: "Audit a change, assemble a feature, or do both. Guided local checks for your first app. Security findings, test challenges and reviewable evidence for teams shipping many changes."
readmeQualityOk: true
url: "https://github.com/zrk222/code-factory"
homepage: "https://zrk222.github.io/code-factory/playground/"
language: "Python"
languages: ["Python"]
languagePcts: [87]
topics: ["ai-agents", "claude-code", "codex", "prompt-injection", "developer-tools", "mcp", "visual-studio-code", "ai-coding-assistant", "model-context-protocol", "agent-security"]
stars: 5
forks: 2
openIssues: 5
closedIssues: 8
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-07-08T07:25:14Z"
lastCommitAt: "2026-12-29T17:05:18Z"
lastReleaseAt: "2026-07-12T01:51:17Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded"]
healthScore: 92
undervaluedScore: 58
maintainers: ["zrk222"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1293217553/ff9df701-7476-4023-8759-098d5a82c75b"
fundingLinks: ["CUSTOM:https://buy.stripe.com/4gM00d8LP0Bn2F20O95Ne00"]
discussionCount: 1
---

# Code Factory

**Your tests pass. Would they catch a broken feature?**
Stage an edit in a trusted Git project. Check it locally, then see whether
a passing test would catch a deliberate change to your code.

**Python 3.11 or newer is required for core 0.56.4.** Python 3.10 cannot
install this release. An unpinned install on 3.10 can select the older 0.54.0
instead. Use the explicit Python version below and check `factory --version`.

```sh
uv tool install --python 3.11 factoryline-code-factory
factory check --staged
factory first-proof --mine
```

The last command runs a project test in a temporary copy. In a new interactive
workspace, `factory` asks before running a test. In CI, select the proof explicitly.
Local checks are free and unlimited.
