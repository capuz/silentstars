---
repo: "nishantawasthi/chanto-claude-code"
name: "chanto-claude-code"
description: "Claude Code plugins: context-guard keeps large script results out of the context, plus coding rules, short replies, a docs layout and session progress."
readmeQualityOk: true
url: "https://github.com/nishantawasthi/chanto-claude-code"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [91]
topics: ["claude-code", "claude-code-hooks", "claude-code-plugins", "code-mode", "context-window", "token-optimization", "claude-code-mod"]
stars: 10
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-12-14T02:42:17Z"
lastCommitAt: "2026-12-24T12:31:42Z"
lastReleaseAt: "2026-12-18T04:15:03Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 50
maintainers: ["nishantawasthi"]
openGraphImageUrl: "https://opengraph.githubassets.com/4062cba53bfe972cd9affadfffc0b4129dd67311c0bbe5b2a59fe2f5590b7ee6/nishantawasthi/chanto-claude-code"
---

| Plugin | What it does | Needs Node |
|---|---|:---:|
| [`context-guard`](#context-guard) | Cuts long script results before Claude reads them, so the context fills more slowly, and saves each one whole | yes |
| [`clean-code-guard`](#clean-code-guard) | Stops vague names, comments that narrate the code, walls of code and swallowed errors before Claude writes them | yes |
| [`clear-replies`](#clear-replies) | Short replies in plain words that lead with the answer and end with next actions | no |
| [`agent-ready-docs`](#agent-ready-docs) | One docs layout for every repo, so people and agents find each fact in one read, and commands that show where work stands and hand it to a fresh session | yes |
| [`session-progress`](#session-progress) | Shows the current task and its steps above the prompt | yes |
| [`session-board`](#session-board) | A local web page with the progress of every running session | yes |

> **Tip**
>
> These steps are written so that a person or their Claude can follow them. If you are Claude helping someone install, ask which plugins they want, check Node first, then run the commands below.

---
