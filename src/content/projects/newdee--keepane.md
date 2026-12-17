---
repo: "newdee/keepane"
name: "keepane"
description: "Pane as an actor | Persistent terminal panes, each with its own inbox: a terminal multiplexer."
readmeQualityOk: true
url: "https://github.com/newdee/keepane"
homepage: "http://dfine.tech/keepane/"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["terminal", "terminal-multiplexer", "keepane"]
stars: 14
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 9
createdAt: "2026-09-12T11:55:27Z"
lastCommitAt: "2026-12-17T11:27:38Z"
lastReleaseAt: "2026-09-23T12:46:20Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 59
maintainers: ["newdee", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9d4517bb1c440bed2f35d7798d3252bc148dcaaa1afaf67dcb7bfcd2cdb05f1f/newdee/keepane"
---

# keepane

[中文说明](https://github.com/newdee/keepane/blob/HEAD/README.zh-CN.md) · **[Feature tour →](https://dfine.tech/keepane/)** · [FAQ](https://github.com/newdee/keepane/blob/HEAD/docs/FAQ.md) · [Principles](https://github.com/newdee/keepane/blob/HEAD/docs/design/principles.md)

**A terminal workspace for AI agents.**

keepane is a terminal multiplexer built as a workspace for AI agents and
the people who run them. It gives them three things:

- **Workspace**: persistent panes and sessions. Programs keep running
  after the terminal closes, and the layout comes back after a reboot.
- **Communication**: every pane has an inbox. Panes, scripts and agents
  pass tasks to each other, on one computer or across two you have paired.
- **Observability**: what each agent is doing and has done: its state,
  model, cost and context, and a trace of each step.

keepane manages the workspace and how work moves through it. It does not
decide how an agent thinks or works, so it fits any vendor, model or agent
harness. The usual tmux keys, commands and config file keep working.
