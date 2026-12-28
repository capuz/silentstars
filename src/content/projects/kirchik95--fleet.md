---
repo: "kirchik95/fleet"
name: "fleet"
description: "Offload heavy builds, tests, and Docker workloads to remote SSH workers — CLI, AI agent skill, and macOS GPUI monitor"
readmeQualityOk: true
url: "https://github.com/kirchik95/fleet"
language: "Rust"
languages: ["Rust"]
languagePcts: [88]
topics: ["ai-agents", "claude-code", "cli", "codex", "devops", "gpui", "macos", "rust", "ssh"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-12-04T14:03:24Z"
lastCommitAt: "2026-12-28T14:27:09Z"
lastReleaseAt: "2026-12-14T21:41:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 54
maintainers: ["kirchik95"]
openGraphImageUrl: "https://opengraph.githubassets.com/572420133cf042f8d8c506d023a73e210922efbaeb3427050c740df998e6c8b9/kirchik95/fleet"
---

# <img src="https://raw.githubusercontent.com/kirchik95/fleet/HEAD/landing/fleet.svg" width="28" height="28" alt=""> Fleet

**Run builds and tests on your other computers over SSH.** When several coding agents run checks at once, they can use up your laptop’s CPU and memory. Fleet picks a free Linux or macOS machine and runs your command there.

[Demo](https://kirchik95.github.io/fleet/?lang=en#demo) · [Install](#quick-start) · [Download 0.25.0](https://github.com/kirchik95/fleet/releases/tag/v0.25.0) · [Commands](https://github.com/kirchik95/fleet/blob/HEAD/docs/commands.md) · [AI agents](#the-remote-hosts-skill) · [New features](#new-features) · [Русский](https://github.com/kirchik95/fleet/blob/HEAD/README.ru.md)

```sh
fleet run --sync --isolated \
  -- cargo test
```

Fleet runs the tests in a separate copy of your project. You see the output and exit code in your terminal. Your local source files stay unchanged.

*Fleet Next Live on macOS, with demo data.* Full-size map · [Light theme](https://github.com/kirchik95/fleet/blob/HEAD/docs/screenshots/map-light.png) · [Dark theme](https://github.com/kirchik95/fleet/blob/HEAD/docs/screenshots/map-dark.png)
