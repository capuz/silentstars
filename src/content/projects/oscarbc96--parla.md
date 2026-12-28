---
repo: "oscarbc96/parla"
name: "parla"
description: "A low-resource desktop chat client in Rust for Slack"
readmeQualityOk: true
url: "https://github.com/oscarbc96/parla"
homepage: "https://justparla.com/"
language: "Rust"
languages: ["Rust"]
languagePcts: [84]
topics: ["chat-client", "desktop", "gpui", "low-resource", "rust", "slack", "parla", "parlay", "desktop-app", "gpui-component"]
stars: 6
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-27T23:32:05Z"
lastCommitAt: "2026-12-28T13:35:00Z"
lastReleaseAt: "2026-12-10T11:17:14Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 50
maintainers: ["oscarbc96", "parla-ci[bot]", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1475005053/57ffed45-110a-413f-9752-fb96a3f5ff6c"
discussionCount: 0
---

An open-source, low-resource desktop client for Slack, written in Rust.
  macOS, Linux and Windows. One process, no browser engine for your messages, no telemetry.

> **Unofficial.** Not created by, affiliated with, or supported by Slack
> Technologies, LLC. Use at your own risk.

**[Download](#download)** · **[Try it and tell us what breaks](#help-test-it)**

## How light is it

Parla and the official client, side by side on one Mac, signed in to the same
two workspaces:

| | Parla | Official client |
|---|---:|---:|
| Memory, left idle for 10 minutes | about 110 MB | about 620 MB |
| Memory, switching channels | about 80 MB | about 1 GB |
| Processes | 1 | 7 |
| App size on disk | 92 MB | 312 MB |

Measured on 2026-12-21 with a beta of 0.0.31 and version 4.51.180 of the official
client, on a Mac that was busy with other work and with Parla freshly started
for the switching row. Read it as an order of magnitude, not a benchmark. Calls
need more memory and are not in the table. The
[method, every number and the script](https://github.com/oscarbc96/parla/blob/HEAD/docs/perf/compare.md) are here, so you
can repeat it on your machine.
