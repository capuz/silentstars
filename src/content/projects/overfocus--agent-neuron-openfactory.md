---
repo: "overfocus/agent-neuron-openfactory"
name: "agent-neuron-openfactory"
description: "A review board for OpenFactory: an agent-neuron network that stands in its list of workers as one reviewer"
readmeQualityOk: true
url: "https://github.com/overfocus/agent-neuron-openfactory"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 5
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-25T04:04:12Z"
lastCommitAt: "2026-12-28T13:50:51Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 19
maintainers: ["overfocus"]
openGraphImageUrl: "https://opengraph.githubassets.com/c40118e570fc4690d68f3750c42f2d13e223d96524af3175254c5d9b9a89586e/overfocus/agent-neuron-openfactory"
---

# agent-neuron-openfactory

A review board for [OpenFactory](https://github.com/AgentlyLabs/openfactory). You add it to your list of workers as one
reviewer. Behind that one name is an [agent-neuron](https://github.com/overfocus/agent-neuron) network: it runs your
check, tests whether your tests notice the change, and asks three of your own agents.

```text
openfactory run --on <id> --as reviewer --with board

 change ─> check ─> take the change away, ─> reviewer 1 ─┐
             │      check again              reviewer 2 ─┼─> 2 of 3 ─> Verdict: ready
             │                               reviewer 3 ─┘             Verdict: not ready
             └─ fails: no reviewer is paid for
```

OpenFactory needs no change for this: a worker is any program that takes a task and ends with a verdict.

It can also be the reviewer of a whole workflow:

```text
openfactory run "Let people export their notes" --workflow feature --with claude --review-with board
```

There a review ends by naming the next step. Each reviewer picks one of the steps OpenFactory offers, or asks you a
question, and two of three decide.
