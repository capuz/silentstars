---
repo: "rochecompaan/pi-context-paging"
name: "pi-context-paging"
description: "Bounded rolling context and exact history recovery for Pi"
readmeQualityOk: true
url: "https://github.com/rochecompaan/pi-context-paging"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
stars: 46
forks: 6
openIssues: 1
closedIssues: 4
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-09-28T09:57:09Z"
lastCommitAt: "2026-12-14T10:00:03Z"
lastReleaseAt: "2026-10-07T08:33:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 94
undervaluedScore: 42
maintainers: ["rochecompaan", "noomz", "TommyC81"]
openGraphImageUrl: "https://opengraph.githubassets.com/905044652b4f45d949793a21d16bcddd79d56dfc05d78d70889751cd8d8e7be2/rochecompaan/pi-context-paging"
---

# pi-context-paging

`pi-context-paging` gives Pi a rolling context window with a fixed token budget.
When the window is full, the oldest history leaves the window.
The stored session history does not change.
The model gets tools to find that older history and load its public content again as exact text.
Private assistant blocks remain in stored history, but recovery tools do not return them.
The extension never summarizes history.

## The problem with compaction and handoff

Every model has a context window with a fixed size.
A long session fills this window.
Then Pi must make room before it sends the next request.

Pi usually makes room with compaction.
Compaction keeps a small recent part of the history as it is. By default, this part is 20,000 tokens.
In a busy session, that part covers only the last few steps.
The model writes a summary of everything before that part. The summary replaces those messages.

A handoff is similar.
You ask the model for a summary note, then you start a new session from that note.
