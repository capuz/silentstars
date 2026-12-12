---
repo: "criblio/apm"
name: "apm"
description: "Cribl APM — OpenTelemetry-powered APM experience as a Cribl Search App (Vite + React + TypeScript)"
readmeQualityOk: true
url: "https://github.com/criblio/apm"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [88]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 3
recentReleases: 0
createdAt: "2026-04-14T16:22:33Z"
lastCommitAt: "2026-12-12T18:53:27Z"
lastReleaseAt: "2026-05-29T21:11:03Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 83
undervaluedScore: 45
maintainers: ["coccyx", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/29da069451eba6742b8648da9438bb97b884e6e30a75cb6d8adeac64c99445dd/criblio/apm"
---

# Cribl APM

Cribl APM gives you an APM experience — service health, distributed
traces, dependency maps, and AI-driven root-cause investigation — over
OpenTelemetry data landing in Cribl Search. It runs as a sandboxed
[Cribl App Platform](https://github.com/criblio/apm/blob/HEAD/AGENTS.md) app inside your Cribl Cloud workspace.

APM reads an existing OpenTelemetry dataset. It stores settings in
app-scoped KV and provisions Search resources for derived results and alerts.

## Getting started

Four steps from install to your services on screen.

### 1. Land OpenTelemetry data in a Cribl Search dataset

Cribl APM reads from a dataset that already contains OTel data (default
name `otel`). The dataset needs:

- **Spans** — OTel span rows with `end_time_unix_nano` populated
- **Logs** — rows with a `body` field
- **Metrics** — rows where `datatype == "generic_metrics"`

No OTel data flowing yet? The companion repo
[`criblio/otel-demo-criblcloud`](https://github.com/criblio/otel-demo-criblcloud)
stands up the OpenTelemetry Demo and ships it into Cribl Cloud.
