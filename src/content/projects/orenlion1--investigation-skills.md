---
repo: "orenlion1/investigation-skills"
name: "investigation-skills"
description: "Agent-driven root-cause investigation: correlate signals across Grafana, AWS, Slack, and Atlassian on one timeline, then publish an evidence-pinned report the team and the next lifecycle step build on."
readmeQualityOk: true
url: "https://github.com/orenlion1/investigation-skills"
language: "Python"
languages: ["Python"]
languagePcts: [94]
topics: ["agent-skills", "ai-agents", "atlassian", "aws", "claude-code", "codex", "confluence", "diagrams", "grafana", "incident-response"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-04T19:36:44Z"
lastCommitAt: "2026-12-16T14:41:59Z"
lastReleaseAt: "2026-11-09T15:44:19Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 89
undervaluedScore: 55
maintainers: ["orenlion1"]
openGraphImageUrl: "https://opengraph.githubassets.com/277d9454a7acc8c4910da39601b36b6908255fd32bd7e48d2caeea55812597ad/orenlion1/investigation-skills"
---

# Investigation Skills

**Describe a production problem once; your coding agent investigates it across Grafana, AWS,
code, tickets and Slack, and writes a report your team can trust and build on.**

**Figure 1 — One incident, two ways to investigate it.** Each row shows the same moment on
both paths. Amber, labelled PROBLEM: the stores are read by hand in one chat session. Blue,
labelled SOLUTION: a task file drives the run. The service, times and evidence IDs (`[E1]`…)
are illustrative.
([source](https://github.com/orenlion1/investigation-skills/blob/HEAD/diagrams/DIAGRAM-investigation-overview.dot) ·
[notes](https://github.com/orenlion1/investigation-skills/blob/HEAD/diagrams/DIAGRAM-investigation-overview.md))

## The problem

A root cause is rarely visible in one place. The latency spike is in Grafana, the throttled
resource is in AWS, the deploy that preceded it is in a pull request, and the first customer
symptom is a Slack thread. Reading each store is easy; relating them is the work. Done in a
chat session, the conclusion survives and the reasoning behind it does not.

## How it works

You write a short task file. Saving and closing it starts the run:
