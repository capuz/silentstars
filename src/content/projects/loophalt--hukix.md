---
repo: "loophalt/hukix"
name: "hukix"
description: "Nexvora — a terminal coding agent that builds complete, SEO-ready websites and apps from one prompt, with the Loophalt security scanner built in"
readmeQualityOk: true
url: "https://github.com/loophalt/hukix"
homepage: "https://frinjo.me/loophalt"
language: "Python"
languages: ["Python"]
languagePcts: [99]
topics: ["ai-agent", "cli", "coding-assistant", "developer-tools", "llm", "python", "security", "static-analysis"]
stars: 19
forks: 27
openIssues: 29
closedIssues: 112
watchers: 0
contributors: 27
recentReleases: 0
createdAt: "2026-12-04T12:55:11Z"
lastCommitAt: "2026-12-11T19:57:47Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 92
undervaluedScore: 59
maintainers: ["usaff1231", "rootsiemen", "taniajackline1"]
openGraphImageUrl: "https://opengraph.githubassets.com/427b832f8d4edfb4ee8be018bda5c5ebbe49ce1f84552fef426197df9c239a71/loophalt/hukix"
---

# Hukix

**One prompt in — a complete, working, SEO-ready website or app out.**

Hukix is a terminal coding agent (Claude Code-style) built around one
headline job: give it a single prompt and it plans the project, picks a
scaffold, writes the files, runs the build, fixes its own errors, scans
the result with [Loophalt](https://github.com/loophalt/loophalt) — the
zero-dependency security scanner — and only then calls the job done.
It also reads the live web: hand it any URL and it will profile the site
(tech stack, SEO signals, sitemap, contacts) before it writes a line.

Zero dependencies. Python 3.10+ standard library only. Bring your own
model key — Anthropic, any OpenAI-compatible endpoint, or a local model
via Ollama, LM Studio, llama.cpp or vLLM with no key at all.

> Nexvora is the agent shell of a bigger programme: every tool in the
> Loophalt org (scanner, SEO suite, MergeGate) feeds its data into this
> agent, and that data is being distilled into a house-trained model.
> The end state is one platform where all of it lives inside one agent.

## Install

```bash
git clone https://github.com/loophalt/hukix
cd hukix
pip install .
```
