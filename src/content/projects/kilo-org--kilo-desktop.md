---
repo: "Kilo-Org/kilo-desktop"
name: "kilo-desktop"
description: "The agent behind 10T+ tokens a month, now a desktop app for code and data. 500+ models at provider rates, or one running on your laptop. Plus, native access to Anaconda's 19,000 vetted packages and model catalog."
readmeQualityOk: true
url: "https://github.com/Kilo-Org/kilo-desktop"
homepage: "https://kilo.ai/install"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
stars: 39
forks: 20
openIssues: 49
closedIssues: 24
watchers: 1
contributors: 19
recentReleases: 10
createdAt: "2026-10-21T20:15:38Z"
lastCommitAt: "2026-12-28T15:06:43Z"
lastReleaseAt: "2026-11-17T16:49:34Z"
status: "thriving"
tags: ["release_machine", "fork_magnet"]
healthScore: 85
undervaluedScore: 45
maintainers: ["dependabot[bot]", "mchilvers", "MihaelaStoica"]
openGraphImageUrl: "https://avatars.githubusercontent.com/u/201822503?s=400&v=4"
discussionCount: 0
---

# Kilo Desktop

Kilo Desktop is the desktop app for [Kilo](https://kilo.ai), the AI coding agent. It runs
the Kilo agent locally and brings work sessions, chat, file and git changes, terminals,
notebooks, Python environments, and local models together in one window.

Kilo Desktop is built with Electron and React, as plugins on a small kernel: every
feature, the shell included, is a plugin. It runs on macOS, Windows, and Linux.

This repository is public. You can read the code, build it, and report issues.

## Related projects

- [kilo.ai](https://kilo.ai): Kilo's home page, with [documentation](https://kilo.ai/docs).
- [Kilo-Org/kilocode](https://github.com/Kilo-Org/kilocode): the Kilo CLI, VS Code
  extension, and JetBrains plugin. Kilo Desktop bundles the Kilo CLI and runs it as its
  agent server.
- [Kilo Discord](https://kilo.ai/discord): support, questions, and discussion.

## Updates

Official macOS and Windows builds update themselves. Linux builds ship as a DEB package
and never install updates: when a newer release is out, Settings → About offers a
download link, and you install the newer DEB over the existing one.
