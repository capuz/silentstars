---
repo: "awesamarth/jevdrive"
name: "jevdrive"
description: "Cheap, fast computer use for any AI agent, powered by TypeSafe Jev and built on Cua Driver"
readmeQualityOk: true
url: "https://github.com/awesamarth/jevdrive"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [100]
topics: ["ai-agents", "browser-automation", "claude-code", "codex", "computer-use", "cua-driver", "gui-automation", "macos", "mcp"]
stars: 7
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-21T19:07:03Z"
lastCommitAt: "2026-12-17T22:53:35Z"
lastReleaseAt: "2026-12-17T12:13:27Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 50
maintainers: ["awesamarth"]
openGraphImageUrl: "https://opengraph.githubassets.com/15cf02d1a10d8e3fd50cfa94e1ee7231409d44d427bc3d24daa65a1147c44c0a/awesamarth/jevdrive"
---

# jevdrive

**Cheap, fast computer use for agents.** Your agent gives jevdrive a goal ("open the Bluetooth page in System Settings", "find the AbortController reference on MDN"), and jevdrive does the clicking. [TypeSafe](https://typesafe.ai)'s Jev model picks each step in about half a second for a fraction of a cent; [Cua Driver](https://cua.ai/docs/cua-driver) performs it in the background through the app's accessibility tree or the browser page. The agent only steps back in when it's needed: to supply text, or when Jev is unsure.

It works in native apps and in your own browser, with your logins: jevdrive opens its own tab there and never touches your other tabs.

> **Alpha.** macOS only so far. Expect rough edges; issues welcome.

## Why

An agent that operates a GUI itself reads the screen, thinks, clicks, and repeats, paying a full model turn per click. jevdrive turns a click-heavy task into one tool call. In a small spot check (same agent, same tasks, only the GUI tool changed; each outcome checked in the app; median of 5 runs, every run passed):
