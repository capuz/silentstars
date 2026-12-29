---
repo: "Lokee86/warlock-toolchain"
name: "warlock-toolchain"
description: "SAVE YOUR TOKENS!! Warlock is a series of deterministic tools designed to noticeably reduce token usage and improve code health and quality, thereby raising the complexity ceiling. Do more with less with the Warlock Toolchain."
readmeQualityOk: true
url: "https://github.com/Lokee86/warlock-toolchain"
language: "Rust"
languages: ["Rust"]
languagePcts: [83]
stars: 20
forks: 2
openIssues: 66
closedIssues: 17
watchers: 0
contributors: 4
recentReleases: 9
createdAt: "2026-07-22T01:53:37Z"
lastCommitAt: "2026-12-29T11:28:19Z"
lastReleaseAt: "2026-12-16T07:44:33Z"
status: "thriving"
tags: ["solo_builder", "release_machine"]
healthScore: 84
undervaluedScore: 41
maintainers: ["Lokee86", "cnf"]
openGraphImageUrl: "https://opengraph.githubassets.com/6be5c2ebf92e8496b75d54d5314b43734882020d03027f0918abeac5ed00d78f/Lokee86/warlock-toolchain"
---

# Warlock Toolchain

**Find the callers and tests worth checking before you change a function.**

[Watch the 28-second demo](https://github.com/Lokee86/warlock-toolchain/blob/HEAD/docs/assets/warlock-map.mp4) · [Quick start](#quick-start) · [Agent access](#what-can-an-agent-do) · [Supported languages](#supported-languages)

Warlock maps your code locally, without a language model. Arrows show dependencies and diamonds mark architecture findings.

In [Reliquary](https://github.com/Lokee86/Reliquary/tree/33994fc21bf707cf3c8bb90663a1c8273f0d82ad), `rg -w create_path` matches **186 lines in 69 files**. In the previous release, `Lexicon` narrowed those results to **two methods**. Use `arcana find create_path` today. Pick one to [see which callers depend on its return value](#explore-a-change-on-the-desktop).

## Would you use Warlock?

We designed Warlock primarily for coding agents to install and use. You can also use it yourself in the terminal or desktop app. If you’re unsure how it works or whether it’s worth using, give your agent this prompt.

```text
What does this tool do, would you use it, and why?
https://github.com/Lokee86/warlock-toolchain
```
