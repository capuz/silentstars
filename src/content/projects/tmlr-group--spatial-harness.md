---
repo: "tmlr-group/Spatial-Harness"
name: "Spatial-Harness"
description: "[NeurIPS 2026] \"Spatial Harness: Grounding Spatial Reasoning in Executable World States with Physics Engines\""
readmeQualityOk: true
url: "https://github.com/tmlr-group/Spatial-Harness"
homepage: "https://spatial-harness.github.io/"
language: "Python"
languages: ["Python"]
languagePcts: [89]
topics: ["agentic-ai", "embodied-ai", "mujoco", "multimodal-reasoning", "neurips-2026", "physics-engine", "spatial-reasoning", "vision-language-models", "vlm", "world-model"]
stars: 143
forks: 1
openIssues: 0
closedIssues: 1
watchers: 0
contributors: 4
recentReleases: 1
createdAt: "2026-09-30T12:19:52Z"
lastCommitAt: "2026-12-16T02:08:01Z"
lastReleaseAt: "2026-12-15T14:34:54Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 22
maintainers: ["Aboriginer", "AndrewZhou924", "wilsonccccc"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1397850705/42bb467a-6996-444f-999a-2cc69b1b26af"
---

Spatial Harness

  Sangni Duan<sup>1</sup>&emsp;

**Spatial Harness** lets a vision-language model (VLM) execute spatial reasoning
instead of imagining it. The scene is written as an explicit world state and
instantiated in a physics engine, so a turn or a move is computed from the geometry,
and the model answers from measurements and rendered views that it can check its
judgment against. The assumed layout and the result of every operation stay available
for inspection, and the same harness works with open- and closed-weight VLMs. On
MindCube it improves Qwen3.5-27B from 52.70% to 71.14%, 7.52 points above pySpatial;
given the annotated scene, it reaches 98.25%, against 71.81% when the model reasons
over the same scene internally.

## Execution Walkthrough

Given three partial input views and a multi-step spatial question, the **Perceiver**
compiles object locations, metric bearings, and question constraints into an explicit
MuJoCo scene. The **Reasoner** then interacts with the persistent `mujoco_sim` state
via Python calls—executing a 180° turn, inspecting the rendered view, and turning again
to verify what lies behind—before producing a grounded answer.
