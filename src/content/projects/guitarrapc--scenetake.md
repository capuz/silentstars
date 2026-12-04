---
repo: "guitarrapc/scenetake"
name: "scenetake"
description: "Run a YAML scenario and record terminal output as asciinema v3 .cast and animated .svg without installing asciinema"
readmeQualityOk: true
url: "https://github.com/guitarrapc/scenetake"
homepage: "https://guitarrapc.github.io/scenetake/"
language: "C#"
languages: ["C#"]
languagePcts: [96]
topics: ["asciinema", "cast", "console", "svg", "terminal", "terminal-recording"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 2
recentReleases: 1
createdAt: "2026-06-16T07:57:31Z"
lastCommitAt: "2026-12-04T19:57:14Z"
lastReleaseAt: "2026-10-28T14:45:29Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 95
undervaluedScore: 62
maintainers: ["guitarrapc", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb6a7c02caf51c399e32b57711a2aedb995cb7d865fafa661be8ed10c9eaefd4/guitarrapc/scenetake"
---

# scenetake

English | [日本語](https://github.com/guitarrapc/scenetake/blob/HEAD/README-ja.md)

scenetake makes terminal demos and screenshots that you can remake as often as you like. It runs your commands for real and writes SVG, PNG, GIF, or mp4.

## Why scenetake?

Terminal demos and screenshots that you make by hand become outdated when your tool changes. To remake them, you must retype every command, wait for the output, and watch for typos. This soon becomes tedious.

scenetake makes demos and screenshots easy to remake. It follows a YAML scenario and types the commands for you. In TUIs and interactive apps, it replays keys that you write in the scenario, or keys that it saved while you used the app.

| You want | Command | You get |
| --- | --- | --- |
| An image of one command | `scenetake capture --format png --window macos -- git log --oneline -5` | PNG |
| A recording of you using an app | `scenetake capture --interactive -- vim` | SVG |
| A demo with automatic typing | `scenetake init`, then `scenetake scenario.yaml` | `scenario.yaml` to edit, and SVG |
