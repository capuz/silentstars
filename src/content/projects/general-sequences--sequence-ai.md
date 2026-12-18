---
repo: "General-Sequences/sequence-ai"
name: "sequence-ai"
description: "SequenceLink serves robot policies from GPUs anywhere: the policy runs on a GPU, and the robot connects to it over the internet. Works with openpi, LeRobot, GR00T and Octo, and with any policy written as a class. pip install sequence-ai"
readmeQualityOk: true
url: "https://github.com/General-Sequences/sequence-ai"
homepage: "https://generalsequences.com"
language: "Python"
languages: ["Python"]
languagePcts: [100]
topics: ["action-chunking", "batching", "cuda-graphs", "gr00t", "inference", "latency", "lerobot", "openpi", "policy-serving", "python"]
stars: 249
forks: 1
openIssues: 2
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-17T00:14:54Z"
lastCommitAt: "2026-12-18T05:38:26Z"
lastReleaseAt: "2026-11-24T15:47:13Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 79
undervaluedScore: 25
maintainers: ["GeneralSequences", "peter941221"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1460718006/bfbe2d48-f81e-4e83-9666-1409dc6882b8"
discussionCount: 0
---

| <a href="https://generalsequences.com/"><b>Platform</b></a> | <a href="https://generalsequences.com/docs/open-source/"><b>Documentation</b></a> | <a href="https://generalsequences.com/blog/sequencelink-open-source/"><b>Blog</b></a> | <a href="https://generalsequences.com/papers/scaling-robot-policies-over-wide-area-networks.pdf"><b>Paper</b></a> | <a href="https://x.com/generalsequence/status/2124935044342890522"><b>Twitter/X</b></a> |

[General Sequences](https://generalsequences.com/) builds cloud inference for every robot. We run robot policies on GPUs
near each robot, and SequenceLink is the open-source framework that serves them and connects the robots, the same code
on your own GPUs as on ours.

## How it fits together

**`sequence_ai.network`** is the connection between a robot and the GPU its policy runs on. On the robot, `connect()`
applies the client-side components to one connection. On the server, `one_write` and `ping` wrap a uvicorn or a WebSocket server.
