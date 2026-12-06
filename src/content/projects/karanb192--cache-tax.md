---
repo: "karanb192/cache-tax"
name: "cache-tax"
description: "Keep Claude Code’s prompt cache warm during breaks and show the estimated cost before a cold send."
readmeQualityOk: true
url: "https://github.com/karanb192/cache-tax"
homepage: "https://cachetax.aidojo.si/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["claude-code", "claude-code-plugin", "claude-mods", "function-hooks", "prompt-caching"]
stars: 492
forks: 66
openIssues: 10
closedIssues: 22
watchers: 0
contributors: 14
recentReleases: 6
createdAt: "2026-09-18T17:24:57Z"
lastCommitAt: "2026-12-06T12:22:21Z"
lastReleaseAt: "2026-12-06T12:22:43Z"
status: "thriving"
tags: ["funded", "release_machine"]
healthScore: 90
undervaluedScore: 28
maintainers: ["karanb192", "LemonCANDY42", "orzazade"]
openGraphImageUrl: "https://opengraph.githubassets.com/23459f3848f461d807e82e6fa37f8b55403a3db226350197c7fac574b022d7e4/karanb192/cache-tax"
fundingLinks: ["GITHUB:https://github.com/karanb192"]
---

# Cache Tax for Claude Code

**Keep Claude Code's prompt cache warm during breaks.**

Cache Tax is a Claude Code mod that refreshes your prompt cache while you step away and shows the estimated rewrite cost before a cold send. Run `/keepwarm 90m` before a break. Pings cost tokens; choose a window you expect to return within.

**[Install](#install)** · [Website](https://cachetax.aidojo.si/) · [How it works](#how-it-works) · [Costs and limits](#cost-and-the-plan-limit-question) · [Commands](#commands)

A two-line recap in a 330k-token session triggered a **$6.61 estimate**. After resending, the reported cache write was **$6.28**. Recorded on 2.1.1; current wording says “up to” the estimated token count. These are API-equivalent costs, not extra subscription charges.

## Install

Needs [Claude Code 2.1.287 or later](https://code.claude.com/docs/en/plugins/mods/overview#turn-mods-on-or-off), a one-hour cache and Claude Code left running. Mods are on by default. Pings cost tokens, including uncapped output.

```sh
claude plugin marketplace add karanb192/claude-code-mods
claude plugin install cache-tax@claude-code-mods
```
