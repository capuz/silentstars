---
repo: "richardstartin/instructive"
name: "instructive"
description: "Instruction profiling Java agent"
readmeQualityOk: true
url: "https://github.com/richardstartin/instructive"
language: "Java"
languages: ["Java"]
languagePcts: [88]
stars: 45
forks: 2
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-20T17:58:48Z"
lastCommitAt: "2026-12-10T15:53:16Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 79
undervaluedScore: 26
maintainers: ["richardstartin", "lemire"]
openGraphImageUrl: "https://opengraph.githubassets.com/902d8429feed472a86c242b4a9d12ef01cb5f79def64df5c3cd5c3c5bf6025fb/richardstartin/instructive"
---

# instructive

instructive is a sampling profiler for the JVM that finds the hottest JIT-compiled
methods and gives you an instruction-level profile of each one: which machine
instructions inside the method the CPU time is spent on.

## Why

Most JVM profilers sample stack traces. On each sample they unwind the stack and
record how the current frame was reached, which answers *"which call paths are
expensive?"*. That is the right question for a lot of performance work, but it stops
at the frame. Once you know a method is hot, a stack trace can't tell you what is
going on inside it: which loop, which load, which branch, or whether the code the JIT
produced is the code you expected.

instructive focuses on what goes on *inside* the frame rather than on how the frame
was reached. It doesn't unwind stacks at all. On each sample it records only the
interrupted program counter, attributed to the compiled method that contains it. That
yields two things:
