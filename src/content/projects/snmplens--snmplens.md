---
repo: "SnmpLens/SnmpLens"
name: "SnmpLens"
description: "Free SNMP MIB browser and trap receiver for Windows, macOS and Linux. SNMPv1/v2c/v3, MIB editor with diagnostics, OID monitoring, alert routing to syslog/webhook/email. An open-source alternative to iReasoning MIB Browser and Paessler SNMP Tester."
readmeQualityOk: true
url: "https://github.com/SnmpLens/SnmpLens"
homepage: "https://snmplens.com/"
language: "Go"
languages: ["Go"]
languagePcts: [86]
topics: ["cross-platform", "desktop-app", "golang", "mib", "mib-browser", "network-management", "network-monitoring", "open-source", "snmp", "snmpv3"]
stars: 38
forks: 4
openIssues: 3
closedIssues: 25
watchers: 3
contributors: 3
recentReleases: 0
createdAt: "2026-04-01T15:14:18Z"
lastCommitAt: "2026-12-29T11:28:02Z"
lastReleaseAt: "2026-09-06T19:05:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 97
undervaluedScore: 48
maintainers: ["Wasabules", "dependabot[bot]", "alangregory"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1198595586/1268be74-c495-4ddf-be7b-9570554fb852"
---

A modern, cross-platform SNMP MIB browser, MIB editor and monitoring desktop application —
  dashboards drawn from shareable presets, a trap receiver, and alerts routed to syslog, a webhook or email.
  One binary written in Go for Windows, macOS and Linux, its window drawn with <a href="https://gioui.org/">Gio</a>.

  &nbsp;·&nbsp;
  &nbsp;·&nbsp;
  &nbsp;·&nbsp;

---

## Guides

- [Try it without a device](#try-it-without-a-device) — a simulated server or switch on this machine, in two minutes
- [Credential profiles](#credential-profiles) — named SNMP identifiers, given to targets instead of the defaults
- [Writing a dashboard preset](#writing-a-dashboard-preset) — what to poll on one kind of equipment, and how to draw it
- [Message templates](#message-templates) — the subject and body an alert is sent with
- [Adding MIBs](#adding-mibs) — importing, enabling, diagnosing and editing MIB modules
- [Simulated devices](#simulated-devices) and [custom simulator models](#custom-simulator-models) — the simulator in full
- [Configuration](#configuration) — the settings, and every file SnmpLens writes
- [How SnmpLens compares](#how-snmplens-compares) — against iReasoning, ManageEngine and…
