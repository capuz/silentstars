---
repo: "brrrty/brrrty"
name: "brrrty"
description: "Eleventy, but make it go brrr."
readmeQualityOk: true
url: "https://github.com/brrrty/brrrty"
homepage: "https://brrrty.com"
language: "Rust"
languages: ["Rust"]
languagePcts: [86]
stars: 12
forks: 0
openIssues: 197
closedIssues: 554
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-11-15T17:44:03Z"
lastCommitAt: "2027-01-01T11:40:02Z"
lastReleaseAt: "2027-01-01T09:59:43Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine", "under_pressure"]
healthScore: 95
undervaluedScore: 56
maintainers: ["brrrty[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/9efab4ca5054d20c0007b7c555280267831e7c75142660593ccf488251fa01d9/brrrty/brrrty"
---

Brrrty is a static site generator written in Rust that builds your existing 11ty site, with byte-compatible output, in a fraction of the time. Templates, Markdown and data stay as they are. Your config can run in your own Node as it is, or be ported to a small Rhai script; `brrrty init` sets up either.

Those are measurements from November 2026 of one blog, [joshtronic.com](https://joshtronic.com/), with its config and data ported to Rhai. A site that runs its JavaScript in Node builds differently: on the [corpus](https://brrrty.com/docs/corpus/) sites that do and come out byte-identical, the median first build took 1.58 times as long as 11ty's, and the median build after a content edit 0.94 times ([run of 2026-12-28](https://github.com/brrrty/corpus/actions/runs/52311671392), Brrrty 0.2.202). [Node or Rhai](https://brrrty.com/docs/javascript-config/) explains the difference.
