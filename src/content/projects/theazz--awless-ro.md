---
repo: "theazz/awless-ro"
name: "awless-ro"
description: "Read-only AWS CLI: readable listings, resources by name, relations between them, optional offline graph. Can only Describe/Get/List/Head — enforced by a test. Maintained fork of wallix/awless."
readmeQualityOk: true
url: "https://github.com/theazz/awless-ro"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["awless", "aws", "aws-cli", "cli", "cloud", "devops", "ec2", "go", "golang", "iam"]
stars: 15
forks: 3
openIssues: 8
closedIssues: 28
watchers: 0
contributors: 20
recentReleases: 10
createdAt: "2026-06-08T12:39:01Z"
lastCommitAt: "2026-12-19T16:47:16Z"
lastReleaseAt: "2026-10-23T09:35:24Z"
status: "thriving"
tags: ["hidden_gem", "release_machine"]
healthScore: 92
undervaluedScore: 55
maintainers: ["theazz", "babyhuey", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/62a735d4aefe2a344d75669311b3f4a4f0db30f9544426901881fc2bf16fc21e/theazz/awless-ro"
discussionCount: 0
---

# awless-ro

A command line tool for **looking at** an AWS account: readable tables instead of
JSON, resources by name instead of by id, how they relate to each other, and output
you can pipe — JSON from every command, when a program is the one reading.
Optionally, a local copy of the account to explore offline.

It cannot change anything. Not by convention: every AWS operation it is capable of
calling is a `Describe`, `Get`, `List` or `Head`, and a test enforces that.

## Why this exists

[`wallix/awless`](https://github.com/wallix/awless) was a genuinely good CLI, and it
has been unmaintained since 2018. It no longer builds: `dep` instead of modules, an
old Go, AWS SDK v1, and a vendor directory full of libraries that have since moved
on or been abandoned.

Its two halves aged very differently.

The **write** half — a templating language, hundreds of `create`/`delete`
one-liners, a log, `revert`, a scheduler — is the part you least want to run
unmaintained against a live account. Six years of AWS API drift sits between that
code and reality, and the failure mode is not a wrong listing, it is a wrong change.
It was also most of the maintenance burden.
