---
repo: "olegzhr/altprobe"
name: "altprobe"
description: "Altprobe is a free, open-source security monitoring and observability collector for agentic AI systems"
readmeQualityOk: true
url: "https://github.com/olegzhr/altprobe"
language: "C++"
languages: ["C++", "Python"]
languagePcts: [59, 24]
topics: ["collector", "mcp", "modsecurity-core-rule-set", "ocsf", "opensearch", "siem", "suricata", "envoy", "apisix", "mitre-atlas"]
stars: 65
forks: 18
openIssues: 0
closedIssues: 3
watchers: 3
contributors: 2
recentReleases: 1
createdAt: "2017-02-01T08:36:30Z"
lastCommitAt: "2026-12-15T09:54:10Z"
lastReleaseAt: "2026-10-28T20:41:31Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero"]
healthScore: 94
undervaluedScore: 55
maintainers: ["olegzhr", "keyeagoa"]
openGraphImageUrl: "https://opengraph.githubassets.com/1806a11082d614764b92467d9e8f515e2da9270e248f0591795d0b4d6e6a01b9/olegzhr/altprobe"
---

# Altprobe

.

Altprobe is a free, standalone, open-source security monitoring and observability collector for agentic AI systems, licensed under Apache 2.0. It collects AI gateway traffic, MCP and A2A activity, agent runtime and sandbox events, network observations, OpenTelemetry traces, and CycloneDX scan results. Altprobe normalizes security and audit events into OCSF, correlates supported detection signals, and exports telemetry to OpenSearch, Splunk, or Graylog.

Run Altprobe with your own telemetry sources and SIEM. The optional Alertflex integration adds MCP/API inventory, incident delivery, and on-demand traces.

## Monitoring architecture

Altprobe collects gateway traffic alongside runtime and network observations. Log inputs use files or Redis according to the connector. Instrumented applications and gateways send traces directly to the OTLP receiver.
