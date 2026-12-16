---
repo: "mylifeitsbest/axiom"
name: "axiom"
description: "Lightweight Rust browser: minimal memory, DuckDuckGo and a Google AI Mode panel"
originalDescription: "Лёгкий браузер на Rust: минимум памяти, DuckDuckGo и панель Google AI Mode"
descriptionLang: "ru"
readmeQualityOk: true
url: "https://github.com/mylifeitsbest/axiom"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [68, 21]
stars: 28
forks: 1
openIssues: 79
closedIssues: 58
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-11-23T10:05:45Z"
lastCommitAt: "2026-12-16T14:45:28Z"
lastReleaseAt: "2026-11-24T21:08:46Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "funded", "release_machine"]
healthScore: 86
undervaluedScore: 41
maintainers: ["mylifeitsbest"]
openGraphImageUrl: "https://opengraph.githubassets.com/cab061629ff084a7215122306648f65cde46304371033b126c44b582034e37c3/mylifeitsbest/axiom"
fundingLinks: ["CUSTOM:https://www.donationalerts.com/r/senzorix"]
---

Lightweight browser in Rust. Minimal memory, no unnecessary noise<br>
  and Google AI Mode one keystroke away.

## What it does

- **Dual search.** A query from the address bar goes to the search engine, and the sidebar immediately answers with Google AI Mode. Searching within the results page itself also goes to the panel. The panel is tied to its own search: close the tab and the panel closes too; on other tabs it doesn't get in the way.
- **Ad blocking.** Built in and enabled by default: ad scripts, banners, frames and requests are not loaded, and ad placeholders on pages are hidden, both in tabs and in all frames embedded in them. Rules come from EasyList and RuAdList (for Russian-language sites), and the engine is `adblock` from Brave: checking a request takes microseconds. The shield in the address bar shows how many items were blocked on the page and turns off blocking for that site (the page reloads). "Settings → Security": a toggle, sites without blocking, an all-time counter, and list updates. Every 4 days Axiom downloads fresh lists (this can be turned off, in which case the built-in lists are used).
