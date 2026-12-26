---
repo: "TA2k/ioBroker.bmw"
name: "ioBroker.bmw"
description: "ioBroker Adapter for BMW"
readmeQualityOk: true
url: "https://github.com/TA2k/ioBroker.bmw"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [99]
topics: ["iobroker", "bmw", "mini"]
stars: 31
forks: 15
openIssues: 4
closedIssues: 176
watchers: 7
contributors: 6
recentReleases: 2
createdAt: "2021-08-02T20:02:19Z"
lastCommitAt: "2026-12-26T20:47:52Z"
lastReleaseAt: "2026-12-10T21:14:36Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 98
undervaluedScore: 66
maintainers: ["hombach", "dependabot[bot]", "github-actions[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4109c17ca149863115931720794101ba95ec23bd40b9ab65cb600b4bde223fd2/TA2k/ioBroker.bmw"
---

# ioBroker.bmw

## Versions

## BMW Adapter for ioBroker

This adapter integrates BMW vehicles into ioBroker using the new BMW CarData API with OAuth2 authentication and real-time MQTT streaming. It provides comprehensive vehicle data monitoring for all BMW models linked to your BMW account.

## Sentry

This adapter employs Sentry libraries to automatically report exceptions and code errors to the developers. For more details and information on how to disable error reporting, please consult the [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!

## Data Updata while charging

While charging it can happens that the battery level is not updated via stream because the car is sleeping/standby when turn on the car the data will be updated. You can trigger an update via API `bmw.0.vin.remote.fetchViaAPI`

## Datapoint Description

A detailed datapoint description you can find here [telematic.json](https://github.com/TA2k/ioBroker.bmw/blob/HEAD/telematic.json)
