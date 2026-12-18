---
repo: "eric-fetty/Nautobot_Workflow_Engine"
name: "Nautobot_Workflow_Engine"
description: "Nautobot Workflow Engine:  An enterprise grade workflow orchestrator for full self-service workflows."
readmeQualityOk: true
url: "https://github.com/eric-fetty/Nautobot_Workflow_Engine"
language: "Python"
languages: ["Python"]
languagePcts: [72]
stars: 8
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-10-13T14:59:50Z"
lastCommitAt: "2026-12-18T21:49:24Z"
lastReleaseAt: "2026-11-21T13:30:16Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 56
maintainers: ["kingfetty", "cursoragent"]
openGraphImageUrl: "https://opengraph.githubassets.com/d0921cff534f6f66860b0c61b72ea4a12693866c447058ef13e9c9df96f77387/eric-fetty/Nautobot_Workflow_Engine"
---

# Nautobot Workflow Engine

Define automation in YAML, synchronize it through Nautobot's repository integration,
and launch it from dynamic forms. Execute Python scripts in Nautobot or job templates
in AWX, with ordered actions, reusable results, scheduling, and run history.

## Capabilities

- Typed inputs, Nautobot object lookups, dependent choices, conditional visibility,
  validation, and tabular CSV input.
- Pre-actions, main actions, and post-actions in definition order.
- Reusable Python helpers and repository-backed Jinja filters.
- Immediate or scheduled runs, including optional ServiceNow change windows.
- Execution logs, AWX job monitoring, reporting, and estimated time savings.

## Where It Fits in NAF

The Workflow Engine is primarily the Orchestration block of the
[NAF reference architecture](https://reference.networkautomation.forum/Framework/Framework/).
It also provides Presentation and Intent features, and it delegates network
writes to executors rather than talking to devices itself.
