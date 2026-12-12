---
repo: "blowhorn-ai/tells"
name: "tells"
description: "Am I a Bot? A free bot-detection and browser fingerprint check. What websites can see about your browser."
readmeQualityOk: true
url: "https://github.com/blowhorn-ai/tells"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [77]
topics: ["bot-detection-api", "bot-detection", "ai-detection", "ai-detection-api", "ai-browser-testing", "ai", "ai-browser-automation", "ai-browser-extension", "agentic-browser", "fingerprint-protection"]
stars: 15
forks: 8
openIssues: 29
closedIssues: 51
watchers: 0
contributors: 40
recentReleases: 10
createdAt: "2026-10-21T03:43:37Z"
lastCommitAt: "2026-12-12T21:30:40Z"
lastReleaseAt: "2026-11-16T19:21:44Z"
status: "newborn"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 92
undervaluedScore: 56
maintainers: ["leecalcote", "VanshajPoonia", "yi-nuo426"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1427842723/f0782282-6698-4b7e-9965-6953af882e75"
---

# Blowhorn Tells

**Am I a Bot?** A free check of what websites can see about your browser: the bot-detection and fingerprinting signals a site can read, explained in plain words.

It runs at [tells.blowhorn.ai](https://tells.blowhorn.ai) as one Cloudflare Worker with static assets. Use it to test your own browser, or point your Playwright, Puppeteer, Selenium or extension script at it and read the JSON result.

## Harness read path

Read the finished report from the page. The Raw report panel, `pre#jsonOut` with `[data-tells-report="raw"]`, is the full `/api/report` response as JSON text. Parse that text. The interaction report is at `/client/interaction`, and its check statuses are the ones the server derived. It is complete when `/client/interaction/task/completed` is true. Before Submit, that element holds `No report yet.` or a report whose interaction is not completed.
