---
repo: "nimbusxr/axx"
name: "axx"
description: "Acceptance testing for the agentic era."
readmeQualityOk: true
url: "https://github.com/nimbusxr/axx"
homepage: "https://axx.nimbusxr.us"
language: "Go"
languages: ["Go"]
languagePcts: [82]
topics: ["acceptance", "acceptance-test", "acceptance-testing", "acceptance-tests", "bdd", "bdd-framework", "bdd-tests", "blackbox", "ai", "ai-agent"]
stars: 16
forks: 0
openIssues: 1
closedIssues: 0
watchers: 0
contributors: 2
recentReleases: 10
createdAt: "2026-09-25T05:30:25Z"
lastCommitAt: "2026-12-04T03:42:49Z"
lastReleaseAt: "2026-09-30T02:21:03Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 79
undervaluedScore: 42
maintainers: ["joshuaNathaniel", "axx-release[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/ce4b4af858a65b32657a780ccb223c8e0f0d8c83d1703c99c78cd43a87f38b1c/nimbusxr/axx"
discussionCount: 0
---

# axx

**axx** ("axxeptance") is the open-source behavioral verification layer for agentic software
factories: an acceptance testing framework that verifies running software against executable
acceptance criteria, black-box, independent of the language, architecture or agent that built it.

**Let agents build it. Prove that it works.**

**Using axx?** Everything is at **[axx.nimbusxr.us](https://axx.nimbusxr.us)**: installing it, the
guides, and every step.

## Work on axx

You need [mise](https://mise.jdx.dev), and Docker for the integration tests.

```sh
git clone https://github.com/nimbusxr/axx && cd axx
mise install                    # Go and the tools, at the versions the repository pins
go build -o bin/axx ./cmd/axx   # axx
mise run test                   # go test -race ./...
mise run lint
mise run generate               # after changing steps, config or schemas; generated files are committed
```
