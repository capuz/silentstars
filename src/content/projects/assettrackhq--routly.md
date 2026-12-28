---
repo: "assettrackhq/routly"
name: "routly"
description: "Self-hosted GPS tracking and live dash-cam video for fleet MDVR cameras, on Postgres, with an MCP server for AI agents. An open-source alternative to Streamax FT Vision, CMSv6, Samsara and Motive."
readmeQualityOk: true
url: "https://github.com/assettrackhq/routly"
homepage: "https://routly.app/open-source/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
topics: ["cmsv6", "dashcam", "docker-compose", "fleet-management", "fleet-tracking", "gps-tracking", "jt1078", "jt808", "mcp", "mdvr"]
stars: 22
forks: 2
openIssues: 31
closedIssues: 272
watchers: 1
contributors: 2
recentReleases: 1
createdAt: "2026-12-11T10:50:28Z"
lastCommitAt: "2026-12-28T14:18:50Z"
lastReleaseAt: "2026-12-24T14:07:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 98
undervaluedScore: 48
maintainers: ["theassettrack", "siarhei-ha", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/87a652d015f962b35966be3365277e74d51310cc37bdb4a79dc4f2f2eb2b2c31/assettrackhq/routly"
discussionCount: 0
---

---

# Routly: self-hosted fleet tracking, dash-cam video and tachograph files

Routly is an open-source alternative to CMSv6: a self-hosted (AGPL-3.0) GPS tracking and video
telematics server for MDVR dashcams that speak JT/T 808, JT/T 1078 and T/JSATL12, Howen recorders,
and plain Teltonika GPS trackers. It also keeps a fleet's tachograph files: driver card and vehicle
unit downloads, their due dates and the driving and rest times read out of them. One VM with 2 GB
of memory runs the device gateway, Postgres and a web console with live video, alarm clips, trips,
reports and an MCP server of 52 tools. Devices connect to it directly, with no vendor cloud in
between.

Sizing, hosts, install steps and what the open edition leaves out, on one page:
[routly.app/open-source](https://routly.app/open-source/).

## Questions

**Is there an open-source alternative to CMSv6?**
Routly takes the same JT/T 808 and JT/T 1078 cameras CMSv6 manages, on a Linux VM you run,
under the AGPL. You get the map, alarm clips, live video, SD-card footage and reports from one
Docker Compose install.
