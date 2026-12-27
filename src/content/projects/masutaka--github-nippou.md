---
repo: "masutaka/github-nippou"
name: "github-nippou"
description: "Print today's your GitHub activity for issues and pull requests."
readmeQualityOk: true
url: "https://github.com/masutaka/github-nippou"
language: "Go"
languages: ["Go"]
languagePcts: [97]
topics: ["golang", "cobra", "go-github", "cli", "daily-report"]
stars: 77
forks: 11
openIssues: 3
closedIssues: 31
watchers: 1
contributors: 9
recentReleases: 0
createdAt: "2014-12-07T07:27:54Z"
lastCommitAt: "2026-12-27T12:44:31Z"
lastReleaseAt: "2017-10-13T07:28:30Z"
status: "thriving"
tags: ["legacy_hero"]
healthScore: 96
undervaluedScore: 49
maintainers: ["masutaka", "renovate[bot]", "masutaka-github-nippou-ci[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/23aa6612df46a40833d7d732ee9d75a476dcfe45045a40012b1c3907c8ed53a5/masutaka/github-nippou"
---

# github-nippou

[Test]: https://github.com/masutaka/github-nippou/actions/workflows/test.yml?query=branch%3Amain
[Go Reference]: https://pkg.go.dev/github.com/masutaka/github-nippou/v4

Print today's your GitHub activity for issues and pull requests.

This is a helpful CLI when you write a daily report in reference to GitHub. Nippou is a japanese word which means a daily report.

## Installation

Grab the latest binary from the [releases](https://github.com/masutaka/github-nippou/releases) page.

You can install or upgrade to the latest released version with Homebrew:

```
$ brew install --cask masutaka/tap/github-nippou
$ brew upgrade github-nippou
```

If you're interested in hacking on `github-nippou`, you can install via `go install`:

```
$ go install github.com/masutaka/github-nippou/v4@latest
```

Also you can use make command, it's easy to build `github-nippou`:

```
$ make deps
$ make
$ ./github-nippou
```
