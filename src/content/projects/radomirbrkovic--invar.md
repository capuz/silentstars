---
repo: "radomirbrkovic/invar"
name: "invar"
description: "A Claude Code plugin that brings a spec-driven, two-phase generate-and-verify loop to any FastAPI project."
readmeQualityOk: true
url: "https://github.com/radomirbrkovic/invar"
language: "Rust"
languages: ["Rust"]
languagePcts: [92]
stars: 5
forks: 0
openIssues: 12
closedIssues: 86
watchers: 0
contributors: 2
recentReleases: 8
createdAt: "2026-09-20T08:40:01Z"
lastCommitAt: "2026-12-11T19:57:00Z"
lastReleaseAt: "2026-12-11T18:05:50Z"
status: "thriving"
tags: ["solo_builder", "release_machine", "under_pressure"]
healthScore: 97
undervaluedScore: 62
maintainers: ["radomirbrkovic", "claude", "dependabot[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/1378121297/d4a66fd0-7bfb-4034-9129-1ecd4309e52b"
---

**Keep the specification fixed while an AI agent writes the code against it.**

Invar is a Claude Code plugin that turns AI-assisted coding into a disciplined
cycle: a person agrees what "done" means and approves it, a checksum freezes it,
and a change to that target after approval stops the work before it counts as
done.

> **Beta.** The on-disk formats are stable; prompts and commands may still
> change. [What that means](#status) ·
> [Tell us how it went](https://github.com/radomirbrkovic/invar/issues/new?template=2-beta-feedback.yml)

> The name comes from the nickel–iron alloy that barely changes shape under
> heat or load, made for measuring instruments. The measuring rod does not
> stretch to fit the measurement.

```bash
claude plugin marketplace add radomirbrkovic/invar#dist --scope project
claude plugin install invar@invar --scope project
```

Then ask Claude Code to run `invar init`. Full setup: [`docs/INSTALL.md`](https://github.com/radomirbrkovic/invar/blob/HEAD/docs/INSTALL.md).

*A full cycle on a real ticket, from the planner's questions to the review, in
under two minutes. Watch the end: the reviewer flags a business rule the Plan
never named.*

---
