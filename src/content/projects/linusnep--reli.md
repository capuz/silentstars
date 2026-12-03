---
repo: "LinusNEP/ReLI"
name: "ReLI"
description: "ReLI is a language-agnostic human-robot interaction (HRI) framework, designed to enable humans to interact with autonomous agents regardless of the conversation modality or the language of the task instruction."
readmeQualityOk: true
url: "https://github.com/LinusNEP/ReLI"
language: "Python"
languages: ["Python"]
languagePcts: [95]
stars: 5
forks: 1
openIssues: 1
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 1
createdAt: "2025-03-25T14:28:49Z"
lastCommitAt: "2026-12-03T03:00:08Z"
lastReleaseAt: "2026-12-03T02:51:33Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 36
maintainers: ["LinusNEP"]
openGraphImageUrl: "https://opengraph.githubassets.com/0aca77a9c77b9d4ddb65f40626a26932f00622336b21ae121066b59b60091f63/LinusNEP/ReLI"
---

# ReLI: Cross-Lingual Language-to-Action Grounding for Human-Robot Interaction

We present ReLI, a framework that enables humans to instruct a mobile robot **in their own language**, written or spoken, and turns the instructions into safe robot actions. A ReLI robot can answer questions, navigate to named destinations and coordinates, find and approach objects it sees, draw shapes, and report what is around it, etc., all in the user's language.

This repository provides the guidelines to re-implement the corresponding paper [*ReLI: Cross-Lingual Language-to-Action Grounding for Human-Robot Interaction*](https://arxiv.org/abs/2505.01862).

```text
"Fahre zwei Meter vor und dreh dich nach rechts."   ->  MOVE 2 m, TURN right 90°
"导航到厨房"                                          ->  GO_TO_DESTINATION kitchen
"Abeg waka go meet the chair."                       ->  GO_TO_OBJECT "chair" (found with the camera)
```

See [Architecture](https://linusnep.github.io/ReLI/architecture.html).

## Installation

ReLI requires Python ≥ 3.10; an NVIDIA GPU is recommended for perception.

**On the host.** We recommend a virtual environment:
