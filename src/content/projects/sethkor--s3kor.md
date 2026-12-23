---
repo: "sethkor/s3kor"
name: "s3kor"
description: "Up to 13x faster than the aws CLI on buckets of many small objects, and lists large prefixes in parallel. Fast S3 tools in Go that follow the aws s3 cp, sync, ls and rm commands, with S3 to S3 copies using separate destination credentials."
readmeQualityOk: true
url: "https://github.com/sethkor/s3kor"
homepage: "https://github.com/sethkor/s3kor/releases/latest"
language: "Go"
languages: ["Go"]
languagePcts: [98]
topics: ["aws", "s3", "go", "golang", "cli", "homebrew", "scoop", "amazon-s3", "aws-cli", "aws-s3"]
stars: 31
forks: 5
openIssues: 10
closedIssues: 117
watchers: 1
contributors: 5
recentReleases: 0
createdAt: "2018-12-04T02:05:37Z"
lastCommitAt: "2026-12-23T10:44:17Z"
lastReleaseAt: "2019-06-02T09:08:11Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded"]
healthScore: 98
undervaluedScore: 63
maintainers: ["sethkorclaude"]
openGraphImageUrl: "https://opengraph.githubassets.com/3ec5a8a39d3f3e64ec5123edc1c84cf10716e3e9bdd45cb17a51e90d84b6c6e2/sethkor/s3kor"
fundingLinks: ["GITHUB:https://github.com/sethkor"]
---

# s3kor

**Up to 13 times faster than the aws CLI** on buckets of many small objects (11 times at the default settings; see [Performance](#performance)).

Fast AWS S3 command line tools built in [Go](https://golang.org/) using multiparts and multiple threads for fast parallel actions like copy, list and remove to AWS S3 and S3-compatible storage.  Also supported is copying or syncing to a destination bucket with a separate set of credentials which is not a feature of the aws cli.  It follows the [aws cli s3](https://docs.aws.amazon.com/cli/latest/reference/s3/cp.html) commands (`cp`, `sync`, `rm`, `ls`) and their common flags, with a few new ones; see [Not supported yet](#not-supported-yet) for what it doesn't do.
