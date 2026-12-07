---
repo: "loophalt/hukix"
name: "hukix"
description: "Nexvora — a terminal coding agent that builds complete, SEO-ready websites and apps from one prompt, with the Loophalt security scanner built in"
readmeQualityOk: true
url: "https://github.com/loophalt/hukix"
homepage: "https://frinjo.me/loophalt"
language: "Python"
languages: ["Python"]
languagePcts: [95]
topics: ["ai-agent", "cli", "coding-assistant", "developer-tools", "llm", "python", "security", "static-analysis"]
stars: 8
forks: 14
openIssues: 78
closedIssues: 36
watchers: 0
contributors: 13
recentReleases: 0
createdAt: "2026-12-04T12:55:11Z"
lastCommitAt: "2026-12-07T10:31:54Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "fork_magnet"]
healthScore: 82
undervaluedScore: 61
maintainers: ["rootsiemen", "usaff1231", "taniajackline1"]
openGraphImageUrl: "https://opengraph.githubassets.com/dcfe08017c9868cdebe70b261e3559367a550a52213b221e4b501807bcbc46fa/loophalt/hukix"
---

# Nexvora

**One prompt in — a complete, working, SEO-ready website or app out.**

Nexvora is a terminal coding agent (Claude Code-style) built around one
headline job: give it a single prompt and it plans the project, picks a
scaffold, writes the files, runs the build, fixes its own errors, scans
the result with [Loophalt](https://github.com/loophalt/loophalt) — the
zero-dependency security scanner — and only then calls the job done.
It also reads the live web: hand it any URL and it will profile the site
(tech stack, SEO signals, sitemap, contacts) before it writes a line.

Zero dependencies. Python 3.9+ standard library only. Bring your own
model key — Anthropic, any OpenAI-compatible endpoint, or a local model
via Ollama with no key at all.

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
