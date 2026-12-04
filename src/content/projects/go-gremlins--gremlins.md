---
repo: "go-gremlins/gremlins"
name: "gremlins"
description: "A mutation testing tool for Go."
readmeQualityOk: true
url: "https://github.com/go-gremlins/gremlins"
homepage: "https://gremlins.dev"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["go", "mutation-testing", "golang", "testing", "testing-techniques", "testing-tools"]
stars: 497
forks: 54
openIssues: 37
closedIssues: 97
watchers: 7
contributors: 24
recentReleases: 0
createdAt: "2022-06-23T05:05:42Z"
lastCommitAt: "2026-12-04T04:36:08Z"
lastReleaseAt: "2025-12-06T09:29:06Z"
status: "thriving"
tags: []
healthScore: 93
undervaluedScore: 36
maintainers: ["matuszeg", "k3rn31", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/3b6247a1c7d2a0ebb332dc665e130410e4de8fdef0ba2cb2e2a6f95657477f42/go-gremlins/gremlins"
discussionCount: 18
---

Gremlins is a mutation testing tool for Go. It has been made to work well on _smallish_ Go modules, for example
_microservices_, on which it helps validate the tests, aids the TDD process and can be used as a CI quality gate.
As of now, Gremlins doesn't work very well on very big Go modules, mainly because a run can take hours to complete.

## Gremlins version

Gremlins is still in its 0.x.x release, which, as per SemVer, doesn't guarantee backward compatibility. What this
means for Gremlins is that configuration flags and/or configuration files can change among minor releases. This may
be important if you use Gremlins in automated builds, for example in _continuous integration_ pipelines.

Also, while in 0.x.x releases, only the current minor release will be maintained; if we are in v0.2.0, no patch
releases will be provided for the v0.1.0 line.
Once Gremlins will reach it's 1.x.x release, it will start to be backward compatible, and we'll decide how many
releases to maintain at the same time (ex. up to two minors before, as Go itself does).
