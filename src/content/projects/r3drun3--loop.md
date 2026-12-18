---
repo: "R3DRUN3/loop"
name: "loop"
description: "Kubernetes-Native Agentic Offensive Framework"
readmeQualityOk: true
url: "https://github.com/R3DRUN3/loop"
language: "Python"
languages: ["Python"]
languagePcts: [77]
topics: ["ai-agents", "automation", "cybersecurity", "kubernetes", "pentesting", "redteam", "offensive-security"]
stars: 170
forks: 35
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 7
createdAt: "2026-12-10T09:49:31Z"
lastCommitAt: "2026-12-18T15:06:16Z"
lastReleaseAt: "2026-12-18T15:10:53Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 90
undervaluedScore: 29
maintainers: ["R3DRUN3"]
openGraphImageUrl: "https://opengraph.githubassets.com/97f7f901e4e1bd06b4830da2c3426c010888931679627529c88e356c5ed3115c/R3DRUN3/loop"
---

# loop

    [](http://unlicense.org/)

 

**A Kubernetes-native Agentic Offensive Framework.**

Hand loop a goal. A planner and a pool of workers (LLM agents running on your cluster) explore
the problem, take actions and write back every observation and finding to a
shared graph.  
The loop runs itself: it decides what to do
next, fans work out to parallel sandboxed workers, tracks a token budget, and stops when the goal is
met or exhausted.  

> **Note**
>
> Loop is an experiment aimed at envisioning what the next generation of autonomous, cloud-native security platforms might look like.  
> It is primarily designed as a backend engine that exposes APIs, allowing teams to integrate programmatically and build their own security assessment workflows.  
> The provided scripts serve as examples of how to deploy the required resources and interact with the platform's APIs.  

loop is built on [kagent](https://kagent.dev) and its gVisor agent substrate, so the
agents that touch the outside world run sandboxed, and anything they read back is treated as
untrusted data.
