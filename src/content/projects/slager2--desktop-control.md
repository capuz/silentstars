---
repo: "slager2/desktop-control"
name: "desktop-control"
description: "Computer use for Claude Code on Linux: Claude sees your screen, clicks, types and finds buttons by name. On your desktop or on its own screen you can watch. MCP server + plugin"
readmeQualityOk: true
url: "https://github.com/slager2/desktop-control"
language: "Python"
languages: ["Python"]
languagePcts: [99]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-12-22T18:56:37Z"
lastCommitAt: "2026-12-29T17:48:57Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 50
maintainers: ["slager2"]
openGraphImageUrl: "https://opengraph.githubassets.com/812425557a8a555d1921040fcb269113488b02015ba700708e3eea6b0d8e5eb7/slager2/desktop-control"
---

# desktop-control

Filmed in slow motion and played at normal speed; transitions are edited.</sub>

An MCP server plus a Claude Code skill that let Claude, or any MCP agent, work on a real
desktop. It can take screenshots, click, type in any language, press shortcuts, switch and
launch apps, press buttons through the accessibility tree, and find text on screen with OCR.

The server has no model of its own and needs no API keys. The agent does the thinking and the
server acts and looks. Platform code sits behind one small backend interface,
`desktop_control/backends/base.py`, with backends for X11, Wayland, Windows and macOS.

Main rule: **no false success.** If an action can't be confirmed or would land in the wrong
place, the tool returns an error instead of "done".

## Status

Each row says only what has actually been checked.
