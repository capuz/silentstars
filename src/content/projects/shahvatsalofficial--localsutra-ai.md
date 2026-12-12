---
repo: "shahvatsalofficial/localsutra-ai"
name: "localsutra-ai"
description: "Offline-first local AI readiness CLI: hardware profile, model-fit estimates, loopback Ollama/llama.cpp diagnostics, honest benchmarks and an independent audit report (HTML/MD/JSON). 25 portable agent skills. Zero dependencies."
readmeQualityOk: true
url: "https://github.com/shahvatsalofficial/localsutra-ai"
homepage: "https://shahvatsalofficial.github.io/localsutra-ai/"
language: "JavaScript"
languages: ["JavaScript", "HTML"]
languagePcts: [67, 33]
topics: ["agent-skills", "audit", "claude-code", "cli", "hardware-profile", "llama-cpp", "local-llm", "model-fit", "offline", "ollama"]
stars: 6
forks: 0
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 4
recentReleases: 6
createdAt: "2026-11-15T20:40:16Z"
lastCommitAt: "2026-12-12T21:23:53Z"
lastReleaseAt: "2026-12-12T21:24:08Z"
status: "newborn"
tags: ["hidden_gem", "release_machine"]
healthScore: 85
undervaluedScore: 40
maintainers: ["vatsaltechnosoft", "shahvatsalofficial"]
openGraphImageUrl: "https://opengraph.githubassets.com/b0a511381b953d544783a0e791508ad7b5a9de58b0253838c35c6d79976432fc/shahvatsalofficial/localsutra-ai"
---

# LocalSutra AI

> **Know your hardware. Choose your model. Keep AI local.**

**Website:** [shahvatsalofficial.github.io/localsutra-ai](https://shahvatsalofficial.github.io/localsutra-ai/) · **npm:** [localsutra-ai](https://www.npmjs.com/package/localsutra-ai)

**LocalSutra AI** is an offline-first command-line tool that answers the questions people ask before running an LLM on their own machine: *Can my computer run this model? Why does it (not) fit? Is my Ollama or llama.cpp server really local? How fast is it on my hardware? What does the report actually prove?*

It needs **no API key, no account and no network by default** (loopback probes stay on `127.0.0.1`; the only intentional outbound path is opt-in `intel --sync` to allow-listed hosts). It has **zero npm dependencies**. Every result states whether it is *measured*, *estimated*, *reported by the runtime*, *not run* or *unknown*, so you never mistake a guess for a benchmark. Intel answers say **“no known issue in bundle dated X”**, never “safe”.
