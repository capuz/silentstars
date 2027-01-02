---
repo: "Kentrow/tapyr"
name: "tapyr"
description: "Declarative API-to-metrics gateway: polls cloud network APIs (Meraki, Aruba Central, Juniper Mist, ThousandEyes, UniFi, Teltonika) within their rate limits and quotas, and exports Prometheus, remote write and OTLP metrics"
readmeQualityOk: true
url: "https://github.com/Kentrow/tapyr"
homepage: "https://tapyr.eu"
language: "Go"
languages: ["Go"]
languagePcts: [86]
topics: ["aruba-central", "golang", "meraki", "metrics", "network-monitoring", "observability", "opentelemetry", "otlp", "prometheus", "rate-limiting"]
stars: 21
forks: 4
openIssues: 9
closedIssues: 17
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-11-04T16:09:05Z"
lastCommitAt: "2027-01-02T10:42:28Z"
lastReleaseAt: "2027-01-02T07:52:24Z"
status: "newborn"
tags: ["solo_builder", "needs_contributors", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 51
maintainers: ["Kentrow", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/38e28a9bb5e2c6c20726ca5d047ea1e1a897f3fbf6d2a32c3ebbb25e2ed9ef52/Kentrow/tapyr"
discussionCount: 0
---

Tapyr is an open source, self-hosted **API-to-metrics gateway**. It collects data from the REST APIs of cloud-managed network gear (Aruba Central, Cisco Meraki, Teltonika...), turns it into clean metrics, and exposes or pushes them to Prometheus, VictoriaMetrics, Mimir or any OTLP backend. One declarative definition per API, no code to write. Network gear is the first use case, not the limit: the engine knows nothing about networks, and any API that serves metrics can be described the same way.

Vendor APIs ration their calls: per second, per day, per month, per organization. Tapyr treats that quota as a budget it plans and spends deliberately, retries included, so that your monitoring never runs the quota of your account dry.

**See it running**: the public demo, [demo.tapyr.eu](https://demo.tapyr.eu), runs Tapyr against the simulators of the built-in providers. Its web UI is read-only, like every Tapyr's.
