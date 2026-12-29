---
repo: "HirofumiTsuda/dagster-otel"
name: "dagster-otel"
description: "OpenTelemetry tracing and observability for Dagster ops and assets, without giving up ownership of your op/asset definitions"
readmeQualityOk: true
url: "https://github.com/HirofumiTsuda/dagster-otel"
homepage: "https://pypi.org/project/dagster-otel/"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["dagster", "distributed-tracing", "observability", "opentelemetry", "otel", "python", "tracing", "dbt"]
stars: 5
forks: 1
openIssues: 8
closedIssues: 45
watchers: 0
contributors: 3
recentReleases: 0
createdAt: "2026-09-15T06:31:15Z"
lastCommitAt: "2026-12-29T13:48:20Z"
lastReleaseAt: "2026-09-27T06:45:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 92
undervaluedScore: 60
maintainers: ["HirofumiTsuda", "dependabot[bot]", "OneCyrus"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1371006678/54ca1a64-06ef-4257-a2cc-51af9a0c865d"
---

# dagster-otel

OpenTelemetry tracing and observability for Dagster ops and assets -- with trace/span IDs
correlated into your own log lines -- without giving up ownership of your op/asset definitions to a
third-party decorator, and without monkeypatching Dagster internals.

> Need tracing without adding `@traced()` calls -- pipelines you don't own the
> source of? See
> [opentelemetry-instrumentation-dagster](https://github.com/HirofumiTsuda/opentelemetry-instrumentation-dagster),
> a separate, explicitly-riskier monkeypatch-based companion package built for
> that one use case. This project's own core stays decorator-based; see
> [Why this exists](#why-this-exists) for why.

*One dashboard, two projects: run metrics from
[dagster-prometheus-exporter](https://github.com/HirofumiTsuda/dagster-prometheus-exporter)
and traces from this project. Opening a trace shows the run's own span, and under it a dbt
step as a `step → asset → check` tree. Run it yourself with the
[combined demo](#combined-demo-this-project--dagster-prometheus-exporter).*

What you get in your tracing backend:
