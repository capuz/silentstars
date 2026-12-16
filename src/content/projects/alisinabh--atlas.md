---
repo: "alisinabh/atlas"
name: "atlas"
description: "A simple performant GeoIP server written in Rust using MaxMind DBs with auto database update"
readmeQualityOk: true
url: "https://github.com/alisinabh/atlas"
language: "Rust"
languages: ["Rust"]
languagePcts: [91]
topics: ["geoip", "geoip-api", "geoip-lookup", "geoip2", "geolocation", "maxmind", "maxmind-geoip"]
stars: 62
forks: 4
openIssues: 1
closedIssues: 1
watchers: 1
contributors: 7
recentReleases: 1
createdAt: "2024-04-20T01:27:31Z"
lastCommitAt: "2026-12-16T16:42:02Z"
lastReleaseAt: "2026-12-11T20:27:08Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "hidden_gem"]
healthScore: 64
undervaluedScore: 35
maintainers: ["alisinabh", "dependabot[bot]", "philiplehmann"]
openGraphImageUrl: "https://opengraph.githubassets.com/42873c80550be71b1c52e3de44b43035570fa533a3b46de95be568a2bf5a6a6a/alisinabh/atlas"
---

# Atlas

Atlas is a GeoIP HTTP service built in Rust. It downloads a [MaxMind](https://www.maxmind.com) database,
an [IP2Location](https://www.ip2location.com) package or a database file from a URL you give, chosen
with `DB_PROVIDER`, keeps it up to date and answers IP geolocation lookups over a very simple HTTP API,
so your services get current IP data without handling database files themselves.

Learn more about Atlas in [**my blog post here**](https://hackernoon.com/ip-geo-location-local-database-vs-remote-apifinding-the-middle-ground-with-atlas).

| | |
|---|---|
| Docker image | [`alisinabh/atlas`](https://hub.docker.com/r/alisinabh/atlas) |
| Source | https://github.com/alisinabh/atlas |
| Live demo and API docs | https://atlas-rs.fly.dev/swagger-ui/ |

This is not MongoDB Atlas or Ariga's Atlas schema tool.

This README describes the `main` branch. For a released version, read the README at its tag,
for example https://github.com/alisinabh/atlas/blob/v0.1.0/README.md.
