---
repo: "m0g13r/luci-app-traffic-chart"
name: "luci-app-traffic-chart"
description: "live traffic chart that uses nf_conntrack to work with hw offloading"
readmeQualityOk: true
url: "https://github.com/m0g13r/luci-app-traffic-chart"
language: "Go"
languages: ["Go"]
languagePcts: [99]
stars: 13
forks: 4
openIssues: 0
closedIssues: 1
watchers: 2
contributors: 2
recentReleases: 10
createdAt: "2026-09-21T09:51:32Z"
lastCommitAt: "2026-12-09T17:14:33Z"
lastReleaseAt: "2026-09-28T20:16:16Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 97
undervaluedScore: 58
maintainers: ["m0g13r", "nextgen-networks"]
openGraphImageUrl: "https://opengraph.githubassets.com/12694aea3f21bd12ea75d90eb9a8b0a516c1851b344902e9b22cf824a1cb878a/m0g13r/luci-app-traffic-chart"
---

# LuCI Traffic Chart

Traffic Chart ist ein Netzwerk-Traffic-Monitor für **OpenWrt und LuCI**. Das Projekt verbindet eine native Go-Backend-Komponente mit der vorhandenen LuCI-Oberfläche und den OpenWrt-/SQM-Integrationsdateien.

Das Backend heißt `trafficchartd`. Es verarbeitet Conntrack-Daten und betreibt den Paket-Capture-Worker; die LuCI-Oberfläche stellt die erfassten Verkehrsdaten, Zuordnungen und Verlaufsansichten dar.

**Aktueller Paketstand:** `1.2.1-r16`  
**Go-Backend-Dokumentation:** [`go/README.md`](https://github.com/m0g13r/luci-app-traffic-chart/blob/HEAD/go/README.md)
