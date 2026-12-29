---
repo: "DJFraz/oxidized-panel"
name: "oxidized-panel"
description: "Web panel for Oxidized network config backups: users and roles, history and diffs, search, run commands on many devices, notifications, GitHub push, HTTPS with Caddy. LibreNMS optional."
readmeQualityOk: true
url: "https://github.com/DJFraz/oxidized-panel"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [65, 29]
topics: ["config-backup", "docker", "flask", "librenms", "mikrotik", "network-automation", "network-management", "oxidized", "routeros", "backups"]
stars: 6
forks: 1
openIssues: 0
closedIssues: 8
watchers: 0
contributors: 1
recentReleases: 5
createdAt: "2026-12-23T23:23:03Z"
lastCommitAt: "2026-12-29T23:03:30Z"
lastReleaseAt: "2026-12-29T23:03:48Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 61
maintainers: ["DJFraz"]
openGraphImageUrl: "https://opengraph.githubassets.com/e6473469a220976f4245f7cd700153a71b8f49cc1e29685fb0fbc3c1a41f2578/DJFraz/oxidized-panel"
discussionCount: 13
---

# Oxidized Panel

A login-protected web panel for [Oxidized](https://github.com/ytti/oxidized), the network config backup tool.
It runs next to Oxidized in Docker and adds what Oxidized lacks on its own: users and roles, a device list you can
filter and act on, history and diffs, search, running commands on many devices, notifications, pushing the history
to GitHub, and editing Oxidized's settings without touching YAML. LibreNMS can be the device source (optional).

It's built and tested mostly with MikroTik RouterOS, but nothing in it is vendor-specific except the restore
instructions (RouterOS, EdgeOS, EdgeSwitch, airOS, plus general steps) and the default file extensions, which you can change.

| | |
|---|---|
|  |  |
| What changed, version by version | Every change across all devices |
|  |  |
| Search every config | Run commands on many devices, results grouped |
|  |  |
| Backup health and config checks | Restore commands filled in for the device, or sent by the panel |
|  |  |
| Presets on a schedule: hourly, daily, chosen days or monthly | Works on a phone |
