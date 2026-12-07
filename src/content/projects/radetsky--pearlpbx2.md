---
repo: "radetsky/PearlPBX2"
name: "PearlPBX2"
description: "Django-based web management interface for Asterisk PBX — SIP endpoints, dialplan, call routing, queues, real-time dashboard, and CDR reporting."
readmeQualityOk: true
url: "https://github.com/radetsky/PearlPBX2"
language: "Python"
languages: ["Python", "CSS"]
languagePcts: [45, 28]
topics: ["asterisk", "call-center", "django", "django-channels", "pbx", "python", "redis", "sip", "telephony", "voip"]
stars: 7
forks: 0
openIssues: 46
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-10-03T08:48:14Z"
lastCommitAt: "2026-12-07T12:27:52Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "funded", "under_pressure"]
healthScore: 76
undervaluedScore: 50
maintainers: ["radetsky"]
openGraphImageUrl: "https://opengraph.githubassets.com/d7b71fb8de5fed58817dee4e5da5a5f6400561be206c8224f4030828f57919e1/radetsky/PearlPBX2"
fundingLinks: ["GITHUB:https://github.com/radetsky", "BUY_ME_A_COFFEE:https://buymeacoffee.com/_oleksii_rad_"]
---

# PearlPBX2 `v2.8.0`

Web-based management interface for [Asterisk PBX](https://www.asterisk.org/), built with Django. Manages SIP endpoints, call routing, queues, and dialplan through a web UI — and generates Asterisk configuration files directly from the database.

## Features

- **Welcome dashboard** — live system status on the home page: DB counts, Asterisk version/uptime, active calls, queue occupancy, 14-day CDR chart, quick navigation links
- **SIP management** — PJSIP transports, endpoints (users), trunks (peers)
- **Dialplan editor** — contexts and extensions in Asterisk AEL syntax with validation
- **Call routing** — prefix-based routing tables
- **Queue management** — queues, members, rules, announcements
- **Real-time operator dashboard** — dark-theme live dashboard (`/dashboard/live/`) with five tabs: Overview, Queues, PJSIP, Bridged, Channels; WebSocket status indicator, hangup actions, queue agent info in call modal, agent state restored after Asterisk restart; old dashboard preserved at `/dashboard/old/`
- **CDR & reports** — call detail records with direction/channel filters, queue logs, callback reports with duration and recordings, call recordings browser
-…
