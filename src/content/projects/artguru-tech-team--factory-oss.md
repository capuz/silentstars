---
repo: "artguru-tech-team/factory-oss"
name: "factory-oss"
description: "Dashboard and CLI that keep agent sessions, decisions and build plans in one place"
readmeQualityOk: true
url: "https://github.com/artguru-tech-team/factory-oss"
language: "Python"
languages: ["Python"]
languagePcts: [72]
stars: 24
forks: 3
openIssues: 27
closedIssues: 31
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-03T16:33:50Z"
lastCommitAt: "2026-12-15T22:39:21Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "under_pressure"]
healthScore: 89
undervaluedScore: 38
maintainers: ["manfromtunis"]
openGraphImageUrl: "https://opengraph.githubassets.com/c65ee82a4a0eb35e1216a947f0f9674d14970d1dbe7e6f5f0811b08d2126e776/artguru-tech-team/factory-oss"
---

# factory

The owner's control page for the AI software factory: what waits on the owner, where every project stands (build, loop, run lane), what each agent is doing, and multi-provider token telemetry and costs (Tokens view: Claude, Antigravity, OpenCode across 24 h / 7 d / 30 d windows with daily stacked bar charts and per-agent accounting). Agents write through the `factory` CLI; T3 Code is the agent registry. The Org chart tab shows who each agent is, who it reports to, when it runs, its command, and what it did in the last 24 h (statuses: ok, late — no action in the window its schedule implies — or failing).

- Validated prototype: `prototype/factory.html` (synthetic data). The real page is `template/factory.html`, filled by `factory build`.
- Decisions from validation: `docs/DECISIONS.md` (binding).
- Design authority: `docs/DESIGN.md`. Product context: `docs/PRODUCT.md`.
- Data contract and its changes from the prototype: `docs/DATA.md`.
