---
repo: "devdacian/coldclone"
name: "coldclone"
description: "Host-side gauntlet for untrusted code"
readmeQualityOk: true
url: "https://github.com/devdacian/coldclone"
language: "Python"
languages: ["Python"]
languagePcts: [91]
stars: 31
forks: 6
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-07-03T14:09:20Z"
lastCommitAt: "2026-12-02T09:29:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 83
undervaluedScore: 21
maintainers: ["devdacian", "0xScratch"]
openGraphImageUrl: "https://opengraph.githubassets.com/2e53a8a7c03eefec2ed2fe1a5f745f156ac1b9022333fde9da4e7d045964799e/devdacian/coldclone"
---

# Coldclone

Neutralizes the auto-execution and prompt-injection surface of a freshly
cloned repo *before* any editor, agent, or toolchain opens it. Turns a live, hostile
tree into an inert, readable one, and flags known-malicious dependencies, all without
executing a single line from the repo.

It is defense-in-depth in front of a stronger isolation boundary (a throwaway
virtual machine, container, or sandbox), not a replacement for one.

## The tools

- **`sanitize_repo.py`** — quarantines (moves + renames, never deletes) every
  auto-execution / prompt-injection trigger file (editor tasks, agent configs,
  git hooks, build-tool configs, …); fails closed on symlinks and
  Trojan-Source filename codepoints; emits non-gating content warnings over the
  files it must leave live so you can read scope.
- **`ioc_scan.py`** — a known-malicious-dependency tripwire that greps lockfiles
  (npm / PyPI / cargo / Go / …) against a maintained indicator list.
