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
stars: 20
forks: 4
openIssues: 9
closedIssues: 17
watchers: 1
contributors: 4
recentReleases: 10
createdAt: "2026-11-04T16:09:05Z"
lastCommitAt: "2026-12-27T15:42:22Z"
lastReleaseAt: "2026-11-09T21:04:09Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 52
maintainers: ["Kentrow", "dependabot[bot]", "carlosEA28"]
openGraphImageUrl: "https://opengraph.githubassets.com/e5678fe31ab179219920c2a236858fa816493e0939577ce3184f041106fd73aa/Kentrow/tapyr"
discussionCount: 0
---

Tapyr is an open source, self-hosted **API-to-metrics gateway**. It collects data from the REST APIs of cloud-managed network gear (Aruba Central, Cisco Meraki, Teltonika...), turns it into clean metrics, and exposes or pushes them to Prometheus, VictoriaMetrics, Mimir or any OTLP backend. One declarative definition per API, no code to write. Network gear is the first use case, not the limit: the engine knows nothing about networks, and any API that serves metrics can be described the same way.

Vendor APIs ration their calls: per second, per day, per month, per organization. Tapyr treats that quota as a budget it plans and spends deliberately, retries included, so that your monitoring never runs the quota of your account dry.

**See it running**: the public demo, [demo.tapyr.eu](https://demo.tapyr.eu), runs Tapyr against the simulators of the built-in providers. Its web UI is read-only, like every Tapyr's.
