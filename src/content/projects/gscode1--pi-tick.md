---
repo: "gscode1/pi-tick"
name: "pi-tick"
description: "Persistent scheduled agent tasks for Pi Coding Agent"
readmeQualityOk: true
url: "https://github.com/gscode1/pi-tick"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [64, 36]
stars: 7
forks: 5
openIssues: 6
closedIssues: 43
watchers: 0
contributors: 6
recentReleases: 8
createdAt: "2026-07-15T10:03:18Z"
lastCommitAt: "2026-12-22T08:56:01Z"
lastReleaseAt: "2026-12-02T06:32:38Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 95
undervaluedScore: 71
maintainers: ["gscode1", "samwei12"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1301467983/e4677fff-9f72-4d1c-90e5-1298c62ceb4a"
---

# Pi Tick

> Persistent scheduled agent tasks for [Pi](https://pi.dev), backed by
> launchd (macOS) or cron (Linux).

Register a prompt + a schedule, and `pi-tick` fires it via your OS's
native scheduler. The runner spawns `pi` in a fresh session (or, with
[`--agent`](#agents), Claude Code, the Antigravity CLI or a plain
[shell command](#command-jobs---agent-command)), captures
the full event stream as a per-run **transcript**, and writes a
`RunRecord` to `runs.jsonl`. Prompts starting with `/` use Pi RPC mode
so slash commands execute as commands, not model-interpreted text. Jobs
persist across restarts, and the machine doesn't need to be awake
exactly on time — the scheduler owns the timer.
