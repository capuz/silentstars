---
repo: "marlon-sousa/screen-readers-mcp"
name: "screen-readers-mcp"
description: "MCP server for AI-agent control of screen readers — drive gestures, capture speech/braille, and automate add-on testing. NVDA today; JAWS/TalkBack bridges planned."
readmeQualityOk: true
url: "https://github.com/marlon-sousa/screen-readers-mcp"
homepage: "https://marlon-sousa.com/projects/"
language: "Python"
languages: ["Python", "Go", "Swift"]
languagePcts: [34, 31, 29]
stars: 11
forks: 3
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 4
recentReleases: 0
createdAt: "2026-07-12T19:23:09Z"
lastCommitAt: "2026-12-05T12:29:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 90
undervaluedScore: 49
maintainers: ["marlon-sousa"]
openGraphImageUrl: "https://opengraph.githubassets.com/340578f8d6e3b4c02fbe9702caaeb8454837937bba21715a00b43b00279ca538/marlon-sousa/screen-readers-mcp"
---

# screen-readers-mcp

An MCP server that gives an AI agent a **real screen reader**. The agent presses
keys, hears what the reader speaks, reads what it sends to a braille display,
and — when it gets stuck — asks the human sitting at the machine.

The first supported reader is **NVDA** on Windows. Others can join: the server
itself knows nothing about NVDA, and each reader ships its own bridge.

## Why you would want this

Testing whether something is usable with a screen reader has always meant a
person doing it: install the build, press the keys, listen to what is said,
decide whether that is right. That loop cannot be automated by inspecting the
accessibility tree, because the tree is not what a user experiences. A control
can be perfectly exposed to the platform API and still be announced as nothing
at all.

This project hands the same loop to an agent, unchanged in kind: it presses the
keys and it listens. So an agent can
