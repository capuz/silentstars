---
repo: "timoheimonen/clocksimulator"
name: "clocksimulator"
description: "Clocksimulator.com A clean, sustainable, open-source, embeddable, and fullscreen analog clock. No ads, no tracking, just a beautiful clock."
readmeQualityOk: true
url: "https://github.com/timoheimonen/clocksimulator"
homepage: "https://www.clocksimulator.com"
language: "HTML"
languages: ["HTML", "Python"]
languagePcts: [54, 45]
topics: ["cloudflare-pages", "css", "html", "javascript", "minimalist", "no-ads", "no-tracking", "iframe-embeds", "localstorage", "screen-wake-lock"]
stars: 20
forks: 3
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 1
recentReleases: 0
createdAt: "2026-02-24T19:51:04Z"
lastCommitAt: "2026-11-28T12:07:04Z"
lastReleaseAt: "2026-03-25T08:52:43Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 43
maintainers: ["timoheimonen"]
openGraphImageUrl: "https://opengraph.githubassets.com/324c77df3cd81f90c179890e0c56a2e39101740ae42eeeccb037ec1627388862/timoheimonen/clocksimulator"
---

# clocksimulator

A clean, fullscreen clock simulator built with plain HTML, CSS, and JavaScript.
The site is available as both an analog clock at [`clocksimulator.com`](https://clocksimulator.com) and a digital clock at [`clocksimulator.com/digital/`](https://clocksimulator.com/digital/).
This is a minimalist, old-school web page with no trackers, no cookies, and no extra bloat. Just a pure clock, nothing more.

## Goals
- Privacy first
- Keep it light and fast
- No ads or tracking cookies, ever
- No user accounts
- No backend
- No 3rd party libraries, only HTML/JS/CSS that can run even offline
- Free for everyone
- Make it as maintenance free as possible
- Just a clock, nothing more or less

## Architecture & Performance

clocksimulator is intentionally built as two **self-contained, Edge-Native pages** (`public/index.html` and `public/digital/index.html`). This architecture ensures infinite scalability, maximum reliability, and lightning-fast performance.
