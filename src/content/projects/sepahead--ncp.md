---
repo: "sepahead/NCP"
name: "NCP"
description: "Protocol for coupling simulations, robots, and recorders in steps: each step runs at most once, the client gets a true verdict after every failure, messages are checked, and runs can be verified. Python and Rust SDKs, Lean proofs. NCP 2 is a release candidate."
readmeQualityOk: true
url: "https://github.com/sepahead/NCP"
homepage: "https://github.com/sepahead/NCP/blob/main/docs/NCP-2-GUIDE.md"
language: "Python"
languages: ["Python"]
languagePcts: [73]
topics: ["nest-simulator", "neurorobotics", "protocol", "robotics", "rust", "sdk", "spiking-neural-networks", "zenoh", "closed-loop", "provenance"]
stars: 16
forks: 1
openIssues: 0
closedIssues: 9
watchers: 1
contributors: 3
recentReleases: 2
createdAt: "2026-06-16T14:29:59Z"
lastCommitAt: "2026-12-15T23:38:43Z"
lastReleaseAt: "2026-10-23T02:56:16Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 55
maintainers: ["sepahead"]
openGraphImageUrl: "https://opengraph.githubassets.com/790461988beb383278ea6e00a0a195e76f255db88a6841a8dff1beedb7953101/sepahead/NCP"
discussionCount: 1
---

# NCP — Neuro-Cybernetic Protocol

NCP couples independent programs, such as a simulated brain and a simulated body, so they work together in steps.
One program, the client, asks another program, the owner, to run one step.
NCP enforces four properties:

- No step runs twice.
- The client learns whether each step ran, did not run, or possibly ran after a failure.
- Both sides detect damaged messages.
- A session record shows which frames traveled and in which order.

Each application defines its own steps and data in a contract.

## Why NCP 2 exists

A closed-loop experiment couples programs that different people write: a simulated brain such as NEST, a simulated body or world, monitors, and recorders.
Each program runs in its own process, and they work in steps.
Four failures can make the result of such an experiment wrong without a visible error:
