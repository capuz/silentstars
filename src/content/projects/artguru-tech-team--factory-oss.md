---
repo: "artguru-tech-team/factory-oss"
name: "factory-oss"
description: "Dashboard and CLI that keep agent sessions, decisions and build plans in one place"
readmeQualityOk: true
url: "https://github.com/artguru-tech-team/factory-oss"
language: "Python"
languages: ["Python", "HTML"]
languagePcts: [73, 20]
stars: 20
forks: 2
openIssues: 16
closedIssues: 3
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-11-03T16:33:50Z"
lastCommitAt: "2026-12-01T20:48:00Z"
status: "newborn"
tags: ["hidden_gem", "under_pressure"]
healthScore: 75
undervaluedScore: 30
maintainers: ["manfromtunis"]
openGraphImageUrl: "https://opengraph.githubassets.com/1589a13671f6acc35235c62ad688bd013b686f3436d1088fb901c0fe6311ec2a/artguru-tech-team/factory-oss"
---

# factory

The owner's control page for the AI software factory: what waits on the owner, where every project stands (build, loop, run lane), what each agent is doing, and multi-provider token telemetry and costs (Tokens view: Claude, Antigravity, OpenCode across 24 h / 7 d / 30 d windows with daily stacked bar charts and per-agent accounting). Agents write through the `factory` CLI; T3 Code is the agent registry. The Org chart tab shows who each agent is, who it reports to, when it runs, its command, and what it did in the last 24 h (statuses: ok, late — no action in the window its schedule implies — or failing).

- Validated prototype: `prototype/factory.html` (synthetic data). The real page is `template/factory.html`, filled by `factory build`.
- Decisions from validation: `docs/DECISIONS.md` (binding).
- Design authority: `docs/DESIGN.md`. Product context: `docs/PRODUCT.md`.
- Data contract and its changes from the prototype: `docs/DATA.md`.
