---
repo: "adamt94/hars"
name: "hars"
description: "Home Assistant rebuilt in Rust — maximum performance per unit of hardware"
readmeQualityOk: true
url: "https://github.com/adamt94/hars"
language: "Rust"
languages: ["Rust"]
languagePcts: [85]
stars: 5
forks: 1
openIssues: 22
closedIssues: 13
watchers: 1
contributors: 4
recentReleases: 1
createdAt: "2026-11-13T19:40:45Z"
lastCommitAt: "2026-12-29T00:15:10Z"
lastReleaseAt: "2026-12-14T14:06:52Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 50
maintainers: ["adamt94", "LumiBot56"]
openGraphImageUrl: "https://opengraph.githubassets.com/7665e7f64206125cf2d52c75ff250bfa279f1bdb14b02d056cd0ae41b09c1a20/adamt94/hars"
---

hars runs your smart home on a Raspberry Pi, mini PC or NAS using the
official Home Assistant dashboard and iPhone app. On the same home,
[hars used 11 MiB of memory compared with Home Assistant’s 203 MiB](https://github.com/adamt94/hars/blob/HEAD/docs/perf/RESULTS.md#reference-install-again-2026-11-20).

**Already running Home Assistant?** [Try hars alongside it in shadow mode](https://github.com/adamt94/hars/blob/HEAD/docs/SHADOW.md)
or [move an existing setup](https://github.com/adamt94/hars/blob/HEAD/docs/MIGRATE.md) before installing.

## What works today

hars is early software for use on your home network. You can control
devices, view history, create automations in the browser or YAML, and
receive notifications on your iPhone. Use `iif` in a notification template
to choose a message based on a sensor reading. Use `if`, `then` and optional
`else` in YAML to choose which actions run.
