---
repo: "hossam9k/masaudit"
name: "masaudit"
description: "Free mobile security scanner that scales its advice to your app's risk. POS, Android, iOS, React Native, Kotlin Multiplatform, or Flutter app."
readmeQualityOk: true
url: "https://github.com/hossam9k/masaudit"
homepage: "https://hossam9k.github.io/#open-source"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["android", "flutter", "ios", "mobilesecurity", "security", "security-audit", "security-scanner", "security-tools", "static-analysis", "react-native"]
stars: 11
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 10
createdAt: "2026-10-23T02:36:52Z"
lastCommitAt: "2026-12-29T05:37:36Z"
lastReleaseAt: "2026-10-25T14:16:03Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 53
maintainers: ["hossam9k", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1430495815/04973478-550b-413e-b6b0-6689e92a9464"
fundingLinks: ["GITHUB:https://github.com/hossam9k", "KO_FI:https://ko-fi.com/hossam9k"]
discussionCount: 0
---

# masaudit

**A free security scanner for mobile apps. It asks what kind of app you're building, then tells you what
to fix first and what you can skip.**

A banking app is told to pin certificates. A news app isn't. masaudit reads the source code of
**Android, iOS, React Native, Kotlin Multiplatform, and Flutter** apps, for
[14 kinds of app](https://github.com/hossam9k/masaudit/blob/main/docs/app-type.md), including **point of sale**.

- **Private:** your code stays on your machine. No account, no telemetry.
- **Practical:** each finding says why it matters, how to fix it, and how to check the fix.
- **Made for AI-assisted teams:** it checks the [skills, hooks, and MCP servers](#it-checks-your-ai-coding-setup-too)
  in your project too. masaudit itself needs no AI.

## Quick start

In your project's root folder, run:

```bash
uvx masaudit .
```

You need Python 3.9 or later and [uv](https://docs.astral.sh/uv/).

With [pipx](https://pipx.pypa.io/):

```bash
pipx run masaudit .
```

With no installer, download `masaudit.pyz` from the
[latest release](https://github.com/hossam9k/masaudit/releases/latest). It works offline:

```bash
python3 ~/Downloads/masaudit.pyz .
```
