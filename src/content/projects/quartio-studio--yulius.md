---
repo: "Quartio-Studio/yulius"
name: "yulius"
description: "Yulius: Quartio's Rust coding-agent workspace (independent v2 implementation)"
readmeQualityOk: true
url: "https://github.com/Quartio-Studio/yulius"
language: "Rust"
languages: ["Rust"]
languagePcts: [82]
stars: 14
forks: 2
openIssues: 21
closedIssues: 714
watchers: 0
contributors: 6
recentReleases: 0
createdAt: "2026-10-07T06:14:06Z"
lastCommitAt: "2026-12-10T18:19:27Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 99
undervaluedScore: 49
maintainers: ["yulius-quartio-studio[bot]", "MrFishPL"]
openGraphImageUrl: "https://opengraph.githubassets.com/4acf35e9bb4a89fc008616dee005de3320e1de04514fd28edaca8c528a53ba8c/Quartio-Studio/yulius"
---

# Yulius

**Your own server where Claude Code agents build software for your team, one task at a time,
with tests, reviews and CI they cannot skip.**

You give Yulius a task ("add a CSV export to the reports page"). It starts a Claude Code session
for it in a contained sandbox, the agent writes a plan, code and tests, gets an independent
review, opens a pull request and merges it into `dev` once Yulius's own CI is green. You watch,
steer and unblock from the browser. Yulius is self-hosted (one Rust binary on one Linux server),
written in Rust and inspired by [Cezar](https://github.com/open-mercato/cezar).

> **Just found Yulius on X/Twitter or [yulius.dev](https://www.yulius.dev/)?** Read
> [the 5-minute path](#from-curious-to-first-task) below. It tells you what you need, what each
> word on the setup screens means and what to click, in order.
>
> **Here to work on Yulius's own code?** Jump to [Developing Yulius](#developing-yulius).
