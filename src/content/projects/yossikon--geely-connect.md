---
repo: "YossiKon/geely-connect"
name: "geely-connect"
description: "Unofficial Home Assistant integration for Geely vehicles (Geely Global / International app) - sensors, climate, lock, charging, GPS and more. Not affiliated with Geely."
readmeQualityOk: true
url: "https://github.com/YossiKon/geely-connect"
homepage: "https://github.com/YossiKon/geely-connect"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["custom-integration", "electric-vehicle", "geely", "geely-ex5", "hacs", "home-assistant", "home-assistant-integration"]
stars: 75
forks: 19
openIssues: 16
closedIssues: 71
watchers: 0
contributors: 13
recentReleases: 0
createdAt: "2026-07-30T08:59:56Z"
lastCommitAt: "2026-12-25T10:13:38Z"
lastReleaseAt: "2026-07-31T22:35:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 95
undervaluedScore: 37
maintainers: ["YossiKon", "saphid", "tomzt"]
openGraphImageUrl: "https://opengraph.githubassets.com/16aa059a280203280e3f443d2c9c3b5dc01ade42f5fc1dc0afdd9411ec178fbc/YossiKon/geely-connect"
---

# Geely Connect

> ⚠️ **Unofficial, community-built integration.** Not affiliated with, endorsed
> by, or supported by Geely. Use at your own risk.

A **security-hardened** [Home Assistant](https://www.home-assistant.io/)
integration for Geely cars that use the **Geely Global / International** app.
It talks directly to Geely's own cloud, the same servers the official app uses,
and adds a hardened transport, full data exposure, efficient polling and a set
of dashboard cards on top.

**Tested by owners on** the **Geely EX5** (Europe, Australia and Brazil), the
**EX2** (Australia on the [new Geely EM
platform](#the-new-geely-em-zeekr-platform--a-different-experimental-model),
South Africa, where it is sold as the **E2**, and Colombia) and the **Starray
PHEV** (Australia). The integration is capability-driven, so other Geely models
should work too: only the entities your car reports are created, and a car with
a tank gets the fuel and engine ones on top.
