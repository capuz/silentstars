---
repo: "smyrgeorge/agent-workspace"
name: "agent-workspace"
description: "A crew of coding agents on one project, run from one app in Emacs."
readmeQualityOk: true
url: "https://github.com/smyrgeorge/agent-workspace"
language: "Emacs Lisp"
languages: ["Emacs Lisp"]
languagePcts: [98]
topics: ["acp", "agent-orchestration", "agent-shell", "ai-agents", "beads", "coding-agents", "emacs", "emacs-lisp", "emacs-package", "git-worktree"]
stars: 10
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-11-28T18:18:21Z"
lastCommitAt: "2026-12-25T03:46:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 36
maintainers: ["smyrgeorge"]
openGraphImageUrl: "https://opengraph.githubassets.com/e359806528da02238d27a053e9a54029b6624decaf78c2fef02f054bd77d1a3e/smyrgeorge/agent-workspace"
discussionCount: 1
---

# Agent workspace

**A crew of coding agents on one project, run from one app in Emacs.**

Agent workspace has several coding agents work on one project at once, as a **crew**. Each agent has a name, a role, a
colour and a state, and works in its own git worktree, on a branch of its own for each piece of work, so agents don't
get in each other's way or touch your checkout. Each is an [agent-shell](https://github.com/xenodium/agent-shell)
session. Its role, a Markdown file, says what it does and may do. One app shows it all: the project's issues on the
left, a stage with a pane per agent beside them, and an Activity panel where the crew talks to you. Agents take
ready issues by themselves, hand work on to each other through the issues, and wait for you to merge what they built.

> **Note**
>
> Agent workspace is young and under active development. Its issues are [Beads](https://github.com/gastownhall/beads)'
> (`bd`): there are no other issue trackers yet. Expect rough edges, and please
> [report what you find](https://github.com/smyrgeorge/agent-workspace/issues).
