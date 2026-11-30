---
repo: "guelfoweb/orbit"
name: "orbit"
description: "Local agentic AI runtime optimized for CPU-only consumer hardware, tool use and efficient local inference."
readmeQualityOk: true
url: "https://github.com/guelfoweb/orbit"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["agent-cli", "cpu-only", "local-llm", "python", "tool-calling", "llama-cpp", "llm"]
stars: 18
forks: 1
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-05-28T21:15:13Z"
lastCommitAt: "2026-11-30T14:11:46Z"
lastReleaseAt: "2026-07-05T16:24:39Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 86
undervaluedScore: 39
maintainers: ["guelfoweb"]
openGraphImageUrl: "https://opengraph.githubassets.com/cb6afc130697665534a1166d983a38997aec92911b760c78d9cd72ec15420122/guelfoweb/orbit"
---

# Orbit

Orbit is a Python local-AI runtime with CPU execution by default. It combines local
chat, model-selected tools, file workflows and static artifact analysis. The
terminal and local web GUI share the runtime. Linux x86_64 is the qualified platform.

The runtime manages tools, sessions, evidence, verification and bounded repair.
The integrated llama.cpp backend handles tokenization, inference, streaming and
model state. Orbit builds its own vendored backend; no separate llama.cpp
installation or external inference server is required.

## Install and quick start

You need Python 3.11 or newer, Git, CMake and a C/C++ build toolchain. ANALYSIS
also requires bubblewrap. Memory and storage requirements depend on the model
and workload.

On Debian/Ubuntu with Python 3.11 or newer:

```bash
sudo apt install git build-essential cmake python3-venv bubblewrap
git clone https://github.com/guelfoweb/orbit.git
cd orbit
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install -e .
python3 scripts/build_native.py
```

Start the local server:

```bash
orbit server
```
