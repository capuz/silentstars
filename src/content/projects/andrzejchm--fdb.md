---
repo: "andrzejchm/fdb"
name: "fdb"
description: "Flutter Debug Bridge - CLI for AI agents to interact with running Flutter apps on device"
readmeQualityOk: true
url: "https://github.com/andrzejchm/fdb"
language: "Dart"
languages: ["Dart"]
languagePcts: [93]
stars: 46
forks: 8
openIssues: 5
closedIssues: 69
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2026-03-24T12:45:44Z"
lastCommitAt: "2026-12-01T11:58:03Z"
lastReleaseAt: "2026-04-27T09:55:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 93
undervaluedScore: 44
maintainers: ["andrzejchm", "sigurdm", "bsutton"]
openGraphImageUrl: "https://opengraph.githubassets.com/6dc4742a6b53e64d775ecb11f551f351b19a948852ae594d9972fe1b291f788d/andrzejchm/fdb"
---

> Give your AI agent eyes and hands on your Flutter app.

**fdb** is a CLI that lets AI coding agents launch, hot reload, screenshot, inspect, and kill Flutter apps running on real devices and simulators -- all from the terminal, no IDE required.

  any agent that can run bash

## Why fdb?

AI agents are great at writing Flutter code. But they can't *see* what the app looks like, *read* runtime logs, or *inspect* the widget tree.

fdb fixes that:

- **Launch** a Flutter app on any connected device or simulator
- **Hot reload / restart** after code changes
- **Screenshot** so the agent can see the UI
- **Read logs** filtered by tag
- **Inspect the widget tree**
- **Select widgets** by tapping on device

Zero dependencies. Pure Dart. Works on macOS and Linux.

### Why not the official Flutter MCP server?

The [Dart & Flutter MCP server](https://docs.flutter.dev/ai/mcp-server) handles code analysis, pub.dev search, formatting, and can also introspect a running app via the Flutter inspector. fdb does something different: **runs the app on a real device and lets the agent interact with it via a bash-native CLI — no MCP client required**.
