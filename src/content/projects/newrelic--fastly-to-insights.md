---
repo: "newrelic/fastly-to-insights"
name: "fastly-to-insights"
description: "Docker image of Fastly to Insights service"
readmeQualityOk: true
url: "https://github.com/newrelic/fastly-to-insights"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [72]
stars: 5
forks: 10
openIssues: 0
closedIssues: 1
watchers: 13
contributors: 35
recentReleases: 0
createdAt: "2018-09-06T21:28:42Z"
lastCommitAt: "2026-12-04T19:53:55Z"
lastReleaseAt: "2026-04-17T20:08:18Z"
status: "watched"
tags: ["hidden_gem", "legacy_hero", "community_watch", "fork_magnet"]
healthScore: 72
undervaluedScore: 58
maintainers: ["nrlkirby", "luis-sosa-NR"]
openGraphImageUrl: "https://opengraph.githubassets.com/241c750a242b157648fcceede2822a828f3ca8e18c9833bf90fa30d05c3b3926/newrelic/fastly-to-insights"
---

# Fastly to Insights

This is the New Relic blessed way to get your Fastly metrics into Insights, packaged as a Docker container image for ease of use!

In order to use the Fastly to Insights Docker image, you will need an active New Relic account with Insights, an active Fastly account with Read access, a New Relic Insights Insert key and a Fastly API Key. The Docker image can be found [here](https://cloud.docker.com/swarm/newrelic/repository/docker/newrelic/fastly-to-insights/general).

Once reporting starts, a `FastlySample` event will become available to query:

```nrql
FROM FastlySample select *
```

## How to use this image

Before you get started, make sure that you have a [Fastly API Key](https://docs.fastly.com/guides/account-management-and-security/using-api-tokens) and a [New Relic Insert Key](https://docs.newrelic.com/docs/insights/insights-data-sources/custom-data/insert-custom-events-insights-api#register).

The Fastly to Insights image is configured by environment variables. These are mandatory:

* `ACCOUNT_ID`
* `FASTLY_KEY`
* `INSERT_KEY`
* `SERVICES`
