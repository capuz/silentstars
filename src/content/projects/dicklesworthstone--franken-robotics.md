---
repo: "Dicklesworthstone/franken_robotics"
name: "franken_robotics"
description: "Robot proving ground and design studio for AI agents: design legged, wheeled and tracked robots, test them in thousands of generated terrains and interiors on CUDA or Metal, see why they fail, and confirm results on FrankenSim."
readmeQualityOk: true
url: "https://github.com/Dicklesworthstone/franken_robotics"
language: "Rust"
languages: ["Rust"]
languagePcts: [58]
topics: ["agent-native", "ai-agents", "co-design", "contact-dynamics", "cuda", "deterministic", "formal-verification", "frankensim", "gpu", "legged-robots"]
stars: 9
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-22T00:55:01Z"
lastCommitAt: "2026-12-18T09:54:45Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 70
undervaluedScore: 37
maintainers: ["Dicklesworthstone"]
openGraphImageUrl: "https://opengraph.githubassets.com/8c00038dd69833259d3e234e42a16a8051d4039009e011ec1291dee0ea35a36f/Dicklesworthstone/franken_robotics"
---

# FrankenRobotics

**FrankenRobotics is a robot proving ground, a robot design studio for AI agents and a mission-query engine, planned
as one mathematical instrument.** In the planned workflow an agent describes a robot through its bodies, joints, actuators, wheels,
tracks, feet, batteries and sensors. It checks the design in seconds without simulating it, gets a baseline
controller synthesized from the model, and runs thousands of worlds at once on CUDA or Metal. It then reads a
structured account of what happened (the first cause of failure, where the energy went, stills of the moment
it slipped), edits the design, and compares the two versions on paired episodes with a test that stays valid
at whatever point it stops. Or it states a mission and asks which designs can do it, which cannot and why, and which
experiment would settle the rest. A result is promoted only after a sample of it re-runs on a CPU referee built on
[FrankenSim](https://github.com/Dicklesworthstone/frankensim).
