---
repo: "alymo8/claude-kit"
name: "claude-kit"
description: "My Claude Code workspace preferences: conventions, skills, and shared tooling"
readmeQualityOk: true
url: "https://github.com/alymo8/claude-kit"
language: "Python"
languages: ["Python"]
languagePcts: [98]
stars: 6
forks: 2
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-07-31T00:16:18Z"
lastCommitAt: "2026-12-13T18:14:26Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 78
undervaluedScore: 43
maintainers: ["alymo8"]
openGraphImageUrl: "https://opengraph.githubassets.com/48cd8ec7794354f7df6b99cc8b9672a91e4ea0391db13d4bb75cbe72685f99d0/alymo8/claude-kit"
---

# Claude Kit

An attempt to open source my agentic coding set up, skills, and shared tooling for building software
with [Claude Code](https://claude.com/claude-code). This repo is the workspace-level
setup that sits above my individual project repos — it defines *how* I work, not
*what* any one project does.

## Install

Anyone can install the kit from this repo's plugin marketplace, without a
checkout. In Claude Code:

```
/plugin install superpowers@claude-plugins-official
/plugin marketplace add alymo8/claude-kit
/plugin install agent-kit@agent-kit
```

This adds every `/agent-kit:*` command and skill, the session hooks, the
conventions and the workspace rules. New versions arrive through `/plugin`.
Run `/agent-kit:statusline` to add the kit's status line.

### Two plugins

- **`agent-kit`**, the full kit from this marketplace: hooks, scripts and
  every command.
- **`agent-kit-lite`**, Markdown only, generated into `lite/` from `plugin/`
  for Anthropic's plugin directory once it is listed. Until then,
  `/plugin install agent-kit-lite@agent-kit` installs it from this
  marketplace.
