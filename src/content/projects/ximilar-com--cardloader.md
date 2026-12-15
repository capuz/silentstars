---
repo: "Ximilar-com/cardloader"
name: "cardloader"
description: "Free desktop app to scan, identify and grade trading and sports cards with the Ximilar API and local LLMs. It can connect to fujitsu ricoh scanners or analyse local folders."
readmeQualityOk: true
url: "https://github.com/Ximilar-com/cardloader"
homepage: "https://www.cardloader.ai"
language: "Rust"
languages: ["Rust", "TypeScript"]
languagePcts: [52, 47]
topics: ["card-scanner", "pokemon", "rust", "sports-cards", "tauri", "trading-cards", "ximilar", "card-identifier", "fujitsu", "card-scanner-library"]
stars: 13
forks: 1
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 10
createdAt: "2026-10-15T11:43:14Z"
lastCommitAt: "2026-12-15T17:04:10Z"
lastReleaseAt: "2026-11-23T16:54:30Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 45
maintainers: ["Cospel", "zrucno"]
openGraphImageUrl: "https://opengraph.githubassets.com/d9268c4a965ab7445bd348f5369268fe639f75fabe10d6de5d18fb66f50a9f42/Ximilar-com/cardloader"
---

Scan trading, sports and comic cards from a folder or a document scanner, identify and grade them with the
  offline on your computer, or let your AI agent (Claude or another, over MCP) identify, price and crop them, and
  keep every run as a session — on your computer and in Ximilar Cards Cloud.

---

Cardloader is an open-source desktop app for Windows, macOS and Linux, built with [Tauri 2](https://tauri.app)
(Rust) and React.

- **Home and setup.** On first launch, five questions (what you scan: trading card games, sports cards or comics;
  which game; whether you grade, check condition or want prices; how cards come in; and whether the Ximilar API or a
  local model identifies them) set the defaults of new sessions; run them again any time from Home or Settings. Home
  shows the cards analysed in the last 7 days, a year of activity, the last sessions and those defaults.
- **Sessions.** Each analysis of a folder, or each run of the scanner, is a session. The table fills in as
  results arrive; click a card to see its images, the best match, price statistics, grading and links.
