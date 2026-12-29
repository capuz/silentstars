---
repo: "jimnguyendev/cyclops"
name: "cyclops"
description: "A headless browser for agents, written from scratch in Blood. V8 runs the scripts, everything else is our own. No Chromium."
readmeQualityOk: true
url: "https://github.com/jimnguyendev/cyclops"
homepage: "https://jimnguyendev.github.io/cyclops/"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [81]
topics: ["ai-agents", "blood-lang", "browser-engine", "cdp", "headless-browser", "playwright", "puppeteer", "v8"]
stars: 6
forks: 1
openIssues: 1
closedIssues: 56
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-12-24T10:14:16Z"
lastCommitAt: "2026-12-29T17:39:15Z"
lastReleaseAt: "2026-12-26T17:32:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 100
undervaluedScore: 69
maintainers: ["jimnguyendev", "TsunamiNori"]
openGraphImageUrl: "https://opengraph.githubassets.com/1eb3582448f1bb9530d4792ade953ce7c4b192c68d86adb31d970dedda63f831/jimnguyendev/cyclops"
---

Written from scratch in <a href="https://blood-lang.org/">Blood</a>, in one file of 51 MB.

**Track an order and save the proof.** Cyclops verified the shipment, captured a screenshot and printed a searchable PDF in **86.5 ms**. Chrome took 636.6 ms. [See the seven-run comparison](#benchmarks).

[Compare task costs](https://jimnguyendev.github.io/cyclops/#cost) · [Try the demo without installing](https://jimnguyendev.github.io/cyclops/#demo)

- **Repeat a verified workflow.** Reuse a plan with a different order number and check the result before you save it.
- **It paints.** Real screenshots and PDFs, with fonts, images, gradients and shadows, and no Chrome installed.
- **Speaks to agents.** `cyclops mcp` gives Claude Code, Codex, Cursor and others a browser with nine tools.
- **Works with what you have.** Puppeteer and Playwright connect to it as they do to Chrome.
- **Behind a fence.** Pages run inside a sandbox of the operating system, on macOS and Linux.

> **Warning**
>
> Cyclops is a few days old, and nobody has audited it. Do not use it for accounts you care about, and read [what does not work](#what-does-not-work) before you depend on it.
