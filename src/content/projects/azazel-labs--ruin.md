---
repo: "Azazel-Labs/Ruin"
name: "Ruin"
description: "The last UI system."
readmeQualityOk: true
url: "https://github.com/Azazel-Labs/Ruin"
homepage: "https://azazel-labs.github.io/Ruin/"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-11-30T05:16:52Z"
lastCommitAt: "2026-12-25T10:23:30Z"
lastReleaseAt: "2026-12-05T08:20:09Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 70
undervaluedScore: 57
maintainers: ["nickdarnell", "github-actions[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1477396798/51de0e7c-78c6-4686-bc6f-3f728f1d9c9a"
discussionCount: 1
---

**Ruin** is a UI system for games and apps. You write HTML and CSS, or Rust in immediate mode, or retained
widgets, or all three on one page. Ruin lays the page out the way Chrome does, draws it on the GPU, and after
that does only the work a change needs: a hover repaints one button, a counter reshapes one line of text, and an
idle frame costs a fraction of a microsecond.

It also tells you exactly what it can't do. Every property it ignores and every value it can't read is a
diagnostic with a line, a column and a fix, so you (or [your coding agent](https://github.com/Azazel-Labs/Ruin/blob/HEAD/llms.txt)) learn what works by being told
instead of guessing.
