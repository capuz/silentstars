---
repo: "ParthJadhav/DiffDeck"
name: "DiffDeck"
description: "open git diffs in browser, add comments & send all to agent"
readmeQualityOk: true
url: "https://github.com/ParthJadhav/DiffDeck"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [93]
topics: ["agent", "ai", "developer-tools", "development", "diff", "git"]
stars: 29
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-04-30T21:33:48Z"
lastCommitAt: "2026-12-29T16:26:06Z"
lastReleaseAt: "2026-07-12T17:27:13Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 77
undervaluedScore: 41
maintainers: ["ParthJadhav", "ImgBotApp"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1225994627/4ec2822c-757c-45b7-a6e1-679bca79f090"
---

# Diffdeck

Open a Git diff in your browser from the terminal.

`diffdeck` starts a local web UI for the diff you ask Git for, then opens it in your browser. Use it when:

- You do not have a diff view where you are editing.
- `git diff` in the terminal is too hard to read.
- You are SSHed into a server and still want a clean visual review.

Optionally, you can comment on changed lines and copy all of them at once for your AI to resolve — the surrounding code context goes with them, so the agent has everything it needs to act.

## Agentic Setup

Tell your coding agent (Claude Code, Cursor, etc.):

```
Install `@parthj/diffdeck` globally with `npm install -g @parthj/diffdeck`, then add `alias gd='diffdeck'` to my shell rc file. Run `gd` whenever I ask you to show me a diff.
```

## Install

```sh
npm install -g @parthj/diffdeck
```

The package is scoped, but the installed command is `diffdeck`.

To update to the latest version:

```sh
npm install -g @parthj/diffdeck@latest
```

(`npm update -g` won't bump globally-installed packages because they're pinned to an exact version at install time.)
