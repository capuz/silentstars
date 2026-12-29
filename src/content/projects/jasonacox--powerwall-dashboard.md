---
repo: "jasonacox/Powerwall-Dashboard"
name: "Powerwall-Dashboard"
description: "Grafana Monitoring Dashboard for Tesla Solar and Powerwall Systems"
readmeQualityOk: true
url: "https://github.com/jasonacox/Powerwall-Dashboard"
language: "Python"
languages: ["Python", "Shell"]
languagePcts: [52, 33]
topics: ["powerwall", "tesla", "tesla-powerwall", "solar-monitor", "dashboards", "grafana-dashboard", "solar-panel-monitor", "frequency", "grafana", "monitoring"]
stars: 475
forks: 92
openIssues: 87
closedIssues: 266
watchers: 37
contributors: 39
recentReleases: 0
createdAt: "2022-02-10T04:49:33Z"
lastCommitAt: "2026-12-29T15:45:16Z"
lastReleaseAt: "2022-09-19T02:53:04Z"
status: "thriving"
tags: ["community_hub"]
healthScore: 92
undervaluedScore: 35
maintainers: ["jasonacox", "jasonacox-sam", "mcbirse"]
openGraphImageUrl: "https://opengraph.githubassets.com/d8e7573e35ff0b0b0abac6e79fc5de75de1b590875761ea03edf63adcf2120f7/jasonacox/Powerwall-Dashboard"
discussionCount: 285
---

# Powerwall-Dashboard

Monitoring Dashboard for Tesla Solar and Powerwall systems using Grafana, InfluxDB, Telegraf and pyPowerwall. Includes live power flow animation, trending data, detailed weather and sun/moon tracking, and extended metrics like system alerts, string data, battery capacity, temperatures, fan speeds, and other internal telemetry via TEDAPI for compatible Powerwall systems.

## Contents

* [Dashboards](#dashboards)
* [Requirements](#requirements)
* [Setup](#setup)
    * [Option 1 - Quick Start](#option-1---quick-start) - run `./setup.sh`
    * [Option 2 - Manual Install](#option-2---manual-install)
    * [Grafana Setup](#grafana-setup) - datasources and importing dashboards
* [Platform Notes](#platform-notes) - Windows 11, Synology and rootless Docker
* [Upgrading](#upgrading)
* [Powerwall 3](#powerwall-3)
* [Troubleshooting](#troubleshooting)
* [Tips and Tricks](#tips-and-tricks) - raw data API, HTTPS reverse proxy, data retention and backups
* [Other Tools and Related Projects](#other-tools-and-related-projects)
* [Support](#support)
* [Acknowledgements](#acknowledgements)
* [Contributors](#contributors)
