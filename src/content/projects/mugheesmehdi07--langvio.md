---
repo: "MugheesMehdi07/langvio"
name: "langvio"
description: "A powerful AI library that bridges Large Language Models (LLMs) with video processing frameworks like YOLO, enabling seamless integration of vision and language for advanced video understanding, object detection, and contextual analysis."
readmeQualityOk: true
url: "https://github.com/MugheesMehdi07/langvio"
language: "Python"
languages: ["Python"]
languagePcts: [93]
stars: 411
forks: 60
openIssues: 1
closedIssues: 0
watchers: 8
contributors: 5
recentReleases: 7
createdAt: "2025-04-01T06:27:25Z"
lastCommitAt: "2026-12-18T09:57:43Z"
lastReleaseAt: "2026-12-18T08:22:22Z"
status: "thriving"
tags: ["release_machine"]
healthScore: 50
undervaluedScore: 28
maintainers: ["MugheesMehdi07", "aoonsyed", "actions-user"]
openGraphImageUrl: "https://opengraph.githubassets.com/b9b82295919e42a77595f87a585a6a8f15b7f29aef4509f7798a58e2b5427cc7/MugheesMehdi07/langvio"
---

# Langvio

**Ask questions about images and videos in plain English. Search everything you've analyzed.**

Langvio uses [Qwen-VL](https://github.com/QwenLM/Qwen2.5-VL) to understand images and videos. You ask a question, and it returns an explanation, structured detections, and an annotated image or video. Every result can be indexed into a local [ChromaDB](https://www.trychroma.com/) store, so you can later find it by describing what you're looking for.

- **Ask in plain English**: "Count the people", "Track the person wearing glasses", "What is happening here?"
- **Images and videos**: objects are located and tracked across video keyframes, with counts and movement summaries.
- **Annotated output**: bounding boxes, labels and tracking overlays.
- **Vector search**: find analyzed media by description, with the time range where objects appear.
- **CLI, Python API and web app.**

## Installation

```bash
pip install langvio                 # core
pip install "langvio[search]"       # + vector search (ChromaDB)
pip install "langvio[webapp]"       # + Flask web app
pip install "langvio[vlm]"          # + run Qwen-VL locally instead of via API
```

Requires Python 3.10–3.12.
