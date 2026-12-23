---
repo: "momentslab/awesome-efficient-videollm"
name: "awesome-efficient-videollm"
description: "Curated list of efficiency mechanisms for Video LLMs (companion to our survey)"
readmeQualityOk: true
url: "https://github.com/momentslab/awesome-efficient-videollm"
homepage: "https://www.killian-steunou.com/videollm-survey"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["awesome", "awesome-list", "efficient-ai", "efficient-inference", "efficient-mllm", "frame-selection", "kv-cache", "long-video-understanding", "mllm", "model-acceleration"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 53
watchers: 0
contributors: 4
recentReleases: 0
createdAt: "2026-07-28T15:54:18Z"
lastCommitAt: "2026-12-23T10:40:21Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 75
undervaluedScore: 19
maintainers: ["killian31", "github-actions[bot]", "CURRENTF"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9bc1d7c7bd16a25cc00948c3cd893d2db08fc163dfb1cb75b44fa509720ecf4/momentslab/awesome-efficient-videollm"
---

# Awesome Efficient Video LLMs

**A curated list of efficiency mechanisms for video large language models (VideoLLMs),
organized by _where in the pipeline the mechanism acts_.**

Fill in the form and a pull request is opened for you.

> **Note**
>
> This list accompanies our survey, [*Why Is Video Still So Expensive? A Survey of Inference-Efficiency
> Mechanisms in Video and Audiovisual LLMs*](https://arxiv.org/abs/2609.10355).
> Contributions are welcome: a missing paper, a better category for an existing one, or an
> updated venue, code, or weights link. See [Contributing](#contributing).

## The pipeline

The four sections follow the encoder–connector–LLM pipeline. A method belongs to the stage
whose computation it removes, and a method that reduces cost at several stages is listed under
each of them, with a chip linking its rows. Bracketed numbers count papers per stage.
