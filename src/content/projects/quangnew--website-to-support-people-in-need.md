---
repo: "QuangNew/Website-to-support-people-in-need"
name: "Website-to-support-people-in-need"
description: "ReliefConnect is a map-centric web platform designed to bridge the gap between people in need of relief aid and willing volunteers/sponsors. Built with ASP.NET Core and React, it features real-time SOS ping tracking, live messaging, role-based access control, and an integrated AI assistant to streamline community support and donation coordination."
readmeQualityOk: true
url: "https://github.com/QuangNew/Website-to-support-people-in-need"
homepage: "https://hotrocuutro.site/"
language: "TypeScript"
languages: ["TypeScript", "C#"]
languagePcts: [54, 35]
topics: ["helper", "philanthropy"]
stars: 5
forks: 2
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-01-27T09:01:41Z"
lastCommitAt: "2026-12-10T15:52:31Z"
lastReleaseAt: "2026-05-16T11:34:36Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 86
undervaluedScore: 70
maintainers: ["QuangNew", "dependabot[bot]", "binn2307"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1143177791/1e1e4303-b4fb-40e2-a12a-ad6d7cde209a"
---

---

## Demo

---

## Introduction

**ReliefConnect** is a web application that connects people in need with organizations and individuals who want to help. The platform operates on a **real-time interactive map**, allowing users to send SOS signals, post supply information, and coordinate relief efforts during natural disasters, epidemics, or difficult circumstances.

### System Roles

| Role | Description |
|------|-------------|
| **Person in Need** | Send SOS requests, update status, receive direct support |
| **Sponsor** | Confirm support, donate via PayOS, track history |
| **Volunteer** | Accept tasks, coordinate transportation, update progress |
| **Admin** | Manage users, moderate content, view system statistics |

---

## Key Features

### 🗺️ Interactive Map (Map-centric UI)
- Leaflet + OpenStreetMap as the primary interface
- Real-time display of **SOS pings**, supply points, and support stations
- **Danger zones** displayed as polygons on the map
- Spatial indexing with **PostGIS GIST index** for optimized `ST_DWithin` queries
- Smart caching: only fetch API when viewport expands, merge results with existing cache
