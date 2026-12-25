---
repo: "davidcoulson/ha-hot-reload"
name: "ha-hot-reload"
description: "Run a Home Assistant integration's new Python without restarting Home Assistant: one file to copy in, plus the Marketplace 'Restart required' repair handled"
readmeQualityOk: true
url: "https://github.com/davidcoulson/ha-hot-reload"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["custom-integration", "hacs", "home-assistant", "hot-reload"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2026-11-28T02:54:58Z"
lastCommitAt: "2026-12-25T03:51:36Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 24
maintainers: ["davidcoulson"]
openGraphImageUrl: "https://opengraph.githubassets.com/7196b3b2153c9cc9ca2438f3a2ccca58e6dee111738cdc489b978cf27092de45/davidcoulson/ha-hot-reload"
---

# Hot reload for Home Assistant integrations

Run the new Python of a custom integration **without restarting Home Assistant**.

## About 44× faster than a restart

Real numbers from one Home Assistant install over two weeks, loading new versions of
[Sextant](https://github.com/davidcoulson/sextant), an indoor-positioning integration:

| | Restart Home Assistant | Hot reload |
| --- | --- | --- |
| Typical (median) | **97 s** | **2.2 s** · ***44× faster*** |
| Fastest | 82 s | 1.6 s · ***51× faster*** |
| Slowest | 398 s | 5.6 s · ***71× faster*** |
| What goes down | Every integration, automation and dashboard | Only Sextant's own entities |
| Samples | 158 restarts | 33 `reload_code` calls |

A restart is timed from Home Assistant's `homeassistant_stop` event to `homeassistant_started`.
A hot reload is timed from the `reload_code` call until one of Sextant's sensors had a state
again. Both come from the recorder database.

### Two weeks on one install

The same install, day by day, before and after hot reload arrived on 26 November:
