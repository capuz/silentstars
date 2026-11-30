---
repo: "lthieu96/paseo-chat-polish"
name: "paseo-chat-polish"
description: "Paseo plugin: a quieter chat timeline, rich text styles, theme dashboard and compact composer"
readmeQualityOk: true
url: "https://github.com/lthieu96/paseo-chat-polish"
homepage: "https://paseo.sh/plugins/lthieu96/chat-polish"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [85]
stars: 15
forks: 15
openIssues: 0
closedIssues: 10
watchers: 0
contributors: 11
recentReleases: 10
createdAt: "2026-10-15T06:11:54Z"
lastCommitAt: "2026-11-30T12:39:09Z"
lastReleaseAt: "2026-10-19T12:52:23Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 99
undervaluedScore: 72
maintainers: ["lthieu96", "tomgrin10", "AJReade"]
openGraphImageUrl: "https://opengraph.githubassets.com/1cebdd2dac9f06f2f436491997bd16f0d8135a71b532911f43d5bc69e3bf2476/lthieu96/paseo-chat-polish"
---

# Chat Polish

A [Paseo](https://paseo.sh) plugin that redraws the agent chat as one quiet column, adds the One Dark Darker Mariana theme, and gives you a dashboard to tune it all with a live preview.

## What it does

- **Tool calls as single rows.** An icon, a verb that shows the state (Running, Ran), the command or file, and a short detail. Open a row for its diff, output or raw input and output. Failed calls keep their red status and follow the same row strength as other calls; hover or open a row to brighten it.
- **Diff wrapping.** Long diff lines scroll horizontally by default. Enable **Wrap diff lines** under **Tool calls** in the dashboard to wrap them to the available width.
- **Steps merged between replies.** The thoughts and tool calls before an answer fold into one row, such as "Edited 1 file and ran 1 command", which opens to each step.
- **Themes.** Pick one of Paseo's built-in themes or a Chat Polish one (Mariana, Ivory, Parchment, Dusk), or edit the colors with contrast checks. Fonts and sizes are set from the same page.
