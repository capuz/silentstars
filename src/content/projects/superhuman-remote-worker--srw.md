---
repo: "superhuman-remote-worker/srw"
name: "srw"
description: "Superhuman Remote Worker (SRW) is a self-hosted agent platform, and the open-source alternative to managed AI agents. Live sessions, automated triggers or background jobs on your own Kubernetes, with isolated pod, VM or virtual workspaces and any model, local or hosted. Apache-2.0."
readmeQualityOk: true
url: "https://github.com/superhuman-remote-worker/srw"
homepage: "https://superhuman-remote-worker.com/"
language: "Python"
languages: ["Python"]
languagePcts: [82]
topics: ["agentic-ai", "ai-agents", "autonomous-agents", "coding-agent", "helm", "kubernetes", "langgraph", "llm", "mcp", "multi-agent"]
stars: 8
forks: 0
openIssues: 0
closedIssues: 66
watchers: 0
contributors: 5
recentReleases: 9
createdAt: "2025-11-03T15:14:52Z"
lastCommitAt: "2026-12-29T22:52:32Z"
lastReleaseAt: "2026-12-11T18:21:54Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 88
maintainers: ["Knaeckebrothero"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1088871116/a931fb88-50f8-458a-8855-f05816204828"
discussionCount: 0
---

# Superhuman Remote Worker

**Self-hosted AI agents on your own Kubernetes, with the models you choose.**

[Website](https://superhuman-remote-worker.com/) ·
[Documentation](https://docs.superhuman-remote-worker.com/) ·
[Get started](https://github.com/superhuman-remote-worker/srw/blob/HEAD/docs/getting-started.md) ·
[Hardware requirements](#hardware-requirements) ·
[Helm install](https://github.com/superhuman-remote-worker/srw/blob/HEAD/helm/README.md)

Superhuman Remote Worker (SRW) runs AI agents on your own Kubernetes cluster.
You talk to an agent in a live session, or hand it a job and let it work
unattended. Anything that needs a shell runs in a separate pod or VM, one per
job or session, and an agent gets scoped access to the repositories, databases
and folders you connect. SRW works with hosted model providers and with any
OpenAI-compatible server, including one you run yourself. It is open source
under the Apache License 2.0.

You build an agent from three reusable parts:
