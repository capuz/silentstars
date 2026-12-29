---
repo: "ZNZ-systems/boxcrane"
name: "boxcrane"
description: "Native Linux VMs and workspaces for Apple silicon Macs. Run builds, tests and Docker containers without Docker Desktop. Give each coding agent its own workspace in a shared VM."
readmeQualityOk: true
url: "https://github.com/ZNZ-systems/boxcrane"
homepage: "https://znz-systems.github.io/boxcrane"
language: "Python"
languages: ["Python"]
languagePcts: [79]
topics: ["containers", "homebrew", "macos", "terminal-ui", "tui", "ai-agents", "apple-silicon", "docker-compose", "mcp", "mcp-server"]
stars: 15
forks: 1
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 3
createdAt: "2026-06-23T14:59:21Z"
lastCommitAt: "2026-12-29T14:36:37Z"
lastReleaseAt: "2026-12-27T12:03:23Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 51
maintainers: ["pzep1", "rznz-cloud"]
openGraphImageUrl: "https://opengraph.githubassets.com/d83ec3a85ea900b9e29228b93578bad5c7b511d412023f02bb080dcf7f0504a1/ZNZ-systems/boxcrane"
---

# boxcrane

### Give every coding agent its own Linux workspace. On your Mac.

Agents work on a copy. You review a patch. Your checkout stays untouched.

**87 ms** to a running Ubuntu VM · **7.5 ms** to fork a workspace · **0 MB** when nothing runs

[Website](https://znz-systems.github.io/boxcrane/) · [Get started](#get-started) · [Benchmarks](#how-fast-is-it) · [Workspaces guide](https://github.com/ZNZ-systems/boxcrane/blob/HEAD/engine/workspaces.md) · [Agent guide](https://github.com/ZNZ-systems/boxcrane/blob/HEAD/docs/agent-guide.md)

## Get started

You need a Mac with Apple silicon and macOS 15 or later.

```sh
brew install pzep1/tap/boxcrane
bx init                      # downloads Linux and installs the agent skill, once
bx start dev                 # with --docker if you need Docker
```

Then, in any Git checkout:

```sh
bx import dev .              # copies your last commit into Linux
bx run dev -- npm test       # runs there, not on your Mac
bx diff dev                  # shows what changed, as a patch
```

Or let your agent do it. `bx init` teaches Claude Code, Codex, Cursor and Gemini CLI how to use boxcrane:
