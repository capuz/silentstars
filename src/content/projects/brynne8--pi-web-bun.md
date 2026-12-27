---
repo: "brynne8/pi-web-bun"
name: "pi-web-bun"
description: "Local browser UI for the pi coding agent, running on Bun with no Node.js toolchain"
readmeQualityOk: true
url: "https://github.com/brynne8/pi-web-bun"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [51, 46]
stars: 8
forks: 0
openIssues: 1
closedIssues: 1
watchers: 0
contributors: 230
recentReleases: 0
createdAt: "2026-10-03T09:14:30Z"
lastCommitAt: "2026-12-27T03:28:49Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 90
undervaluedScore: 44
maintainers: ["agegr", "shani-singh1", "hobostay"]
openGraphImageUrl: "https://opengraph.githubassets.com/aaa1f97ff24ee54fc9e7affc768cecd65b12b06e60a37c2900946df56be2dfff/brynne8/pi-web-bun"
---

# Pi Web (Bun)

[中文文档](https://github.com/brynne8/pi-web-bun/blob/HEAD/docs/README.zh-CN.md) | [日本語](https://github.com/brynne8/pi-web-bun/blob/HEAD/docs/README.ja.md)

> **This is a Bun-focused fork of [agegr/pi-web](https://github.com/agegr/pi-web).** It runs on [Bun](https://bun.sh) with no Node.js, `npm` or `npx` installed, and it has its own opinion about how a coding agent should read in a browser: a long command hands off instead of holding the turn open, a `read` call opens the exact slice it returned, the composer never changes what is under your finger, and a relay dropping its HTTP/2 stream no longer costs you the run. [Differences from upstream](#differences-from-upstream) says what still differs; [Bun setup](#bun-setup) gets it running. Everything else below is upstream's documentation.

Local browser UI for the [pi coding agent](https://github.com/earendil-works/pi). Pi Web uses the same local configuration and session files as pi, so you can browse and resume conversations, run agent turns, configure models and resources, and inspect project files from a browser.
