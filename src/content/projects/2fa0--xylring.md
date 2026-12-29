---
repo: "2fa0/xylring"
name: "xylring"
description: "Lightweight Git cockpit for AI-assisted coding — track AI commit volume, model/agent provenance, and lingering worktrees across repos without opening an IDE."
originalDescription: "Lightweight Git cockpit for AI-assisted coding — track AI commit volume, model/agent provenance, and lingering worktrees across repos without opening an IDE."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/2fa0/xylring"
homepage: "https://2fa0.github.io/xylring/"
language: "Go"
languages: ["Go"]
languagePcts: [96]
topics: ["code-review", "desktop-app", "git", "git-client", "go", "gui", "ai-coding", "coding-agent", "git-worktree", "macos"]
stars: 13
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-13T13:36:45Z"
lastCommitAt: "2026-12-29T10:20:02Z"
lastReleaseAt: "2026-12-02T05:41:33Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 53
maintainers: ["2fa0"]
openGraphImageUrl: "https://opengraph.githubassets.com/0cbe059cd0b82ffbd169273eb3bc19867301f864cafa5506dd4b77e5ab0a6229/2fa0/xylring"
---

View the commit graph, AI model/agent attribution, review diffs, a cross-project board, and uncleaned Worktrees directly, without opening a heavyweight IDE.

---

## Why Xylring?

Xylring was born from a very concrete need: I wanted to build Snapover entirely with AI, without writing a single line of code by hand.

When AI and multiple agents are advancing different projects in parallel in the background, I don't want to open an IDE just to check status, but I urgently need to know several things:

- Where has overall progress reached now? What has changed?
- How many files did that last commit actually change?
- Which AI model and which agent did the work for each commit?
- When several projects are running in parallel, after I switch back, which repository am I in? Which branch? How many `git worktree`s have I forgotten to delete? Did the AI quietly add a worktree somewhere I don't know about that hasn't been committed?
