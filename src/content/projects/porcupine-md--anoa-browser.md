---
repo: "porcupine-md/anoa-browser"
name: "anoa-browser"
description: "Headless browser with full Chrome DevTools Protocol (CDP) support. Distributed as a single self-contained binary — no Node.js or npm required."
readmeQualityOk: true
url: "https://github.com/porcupine-md/anoa-browser"
homepage: "https://anoa.jonggrang.dev"
language: "C++"
languages: ["C++", "JavaScript"]
languagePcts: [56, 28]
stars: 44
forks: 6
openIssues: 2
closedIssues: 5
watchers: 0
contributors: 7
recentReleases: 0
createdAt: "2026-04-23T13:11:23Z"
lastCommitAt: "2026-12-29T00:15:15Z"
lastReleaseAt: "2026-08-12T07:10:10Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 91
undervaluedScore: 44
maintainers: ["anak10thn", "laotoutou"]
openGraphImageUrl: "https://opengraph.githubassets.com/2ee276d789a7e152753ef1118c1a978f373ffb2d576c89d8bb0bc1692e95e993/porcupine-md/anoa-browser"
---

# anoa

A browser you drive from the command line, over MCP, or with any Chrome DevTools Protocol client.
`anoa` is one small binary on the system's own web engine: WKWebView on macOS, WebKitGTK on Linux, WebView2 on
Windows. A running browser serves CDP, MCP and a live viewer (`/view`) on one port; every `anoa <verb>` attaches to
it, does one thing and exits, so the page, cookies and scroll position survive between commands. Puppeteer and
Playwright (`connectOverCDP`) connect to it like Chrome.

**Why v2.** anoa 0.x (v1) bundled Chromium through Qt WebEngine: a ~330 MB bundle per platform. v2 links the
engine the operating system already ships, so the download is a single binary and nothing else is installed with
it. On macOS and Linux the engine is WebKit and anoa emulates CDP on top of it; on Windows WebView2 is Chromium and
anoa serves its native CDP behind the same endpoint. What that changes for v1 users is in
[Upgrading from v1](#upgrading-from-v1).
