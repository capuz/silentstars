---
repo: "weka/linter-driven-development"
name: "linter-driven-development"
description: "Linter-driven development plugins for Claude Code: design, TDD, lint and review rules for Go, Python, TypeScript + React and any language"
readmeQualityOk: true
url: "https://github.com/weka/linter-driven-development"
language: "Shell"
languages: ["Shell"]
languagePcts: [91]
topics: ["ai-coding", "claude-code", "claude-code-plugin", "clean-code", "code-review", "coding-agents", "golang", "linter", "python", "react"]
stars: 9
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 5
recentReleases: 2
createdAt: "2025-10-13T09:02:48Z"
lastCommitAt: "2026-11-30T14:16:51Z"
lastReleaseAt: "2026-10-22T09:34:18Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 66
maintainers: ["buzzdan", "danepitkin"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1075261759/ac8559e7-3fc0-471a-a1c6-1b21f565d187"
---

A <a href="https://claude.ai/code">Claude Code</a> plugin marketplace for <b>linter-driven development</b> — workflows where quality gates (tests, linters, design review) guide your design instead of slowing you down.

## How It Works

Every code change goes through the same steps, in this order:

**Design → Prepare → Implement (TDD) loop → Lint-Refactor loop → Review → Ship**

- **Design** plans the types and the package layout before code exists.
- **Prepare** reshapes the code the change touches, so the feature lands as an addition.
- **Implement (TDD) loop** writes one behavior at a time: a failing test, the code that makes it pass, then a refactor.
- **Lint-Refactor loop** runs the repository's linter and fixes the mechanical findings. A design finding goes to a refactor guided by the rule that covers it, and the loop lints again until the linter is green.
- **Review** is advisory: it runs parallel reviewers, one per rule family, plus a skeptic that rejects extractions that do not earn their keep.
- **Ship** writes the docs and commits when the tests and the linter are green.
