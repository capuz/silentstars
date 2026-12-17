---
repo: "wevm/zembed"
name: "zembed"
description: "Embeddable sandbox for agent harnesses."
readmeQualityOk: true
url: "https://github.com/wevm/zembed"
language: "Zig"
languages: ["Zig"]
languagePcts: [61]
stars: 8
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-12T01:45:47Z"
lastCommitAt: "2026-12-17T05:10:27Z"
lastReleaseAt: "2026-12-13T11:19:42Z"
status: "thriving"
tags: ["solo_builder", "funded", "release_machine"]
healthScore: 90
undervaluedScore: 52
maintainers: ["jxom", "ampagent"]
openGraphImageUrl: "https://opengraph.githubassets.com/c39aa374c929c5c1d3ca8d9141ec4fbdb897570117fe83b1d58cfbe2f420937b/wevm/zembed"
fundingLinks: ["GITHUB:https://github.com/wevm", "CUSTOM:drips.network/wevm.eth"]
---

## Overview

Zembed is a sandbox that an agent harness embeds in its own process. The harness creates a sandbox and decides what code inside it can reach.

| A sandbox holds | What it decides |
| :--- | :--- |
| [Tools](#tools) | What code can call: JavaScript, files, network and the application's own actions |
| [Files](#filesystem) | A virtual filesystem that the application and its scripts share |
| [Permissions](https://zembed.sh/docs/permissions) | Which paths, variables and hosts the tools reach |
| [Limits](https://zembed.sh/docs/limits) | How much work and memory one run may use |

Code runs in a sandbox in two ways. `exec` runs a script to the end. `spawn` lets the harness drive the script and answer the calls the sandbox cannot. [Exec and spawn](https://zembed.sh/docs/exec-spawn) shows both on one script.

| | `exec` | `spawn` |
| :--- | :--- | :--- |
| Who drives the run | The sandbox, to the end | The harness, with `for await` |
| A tool the sandbox supplies | Runs | Runs inside the loop |
| A tool the sandbox lacks | Fails the run with `denied` | Returns to the harness as a pending call |
| Snapshot and replay | No | Yes |
