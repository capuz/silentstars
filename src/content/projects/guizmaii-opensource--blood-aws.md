---
repo: "guizmaii-opensource/blood-aws"
name: "blood-aws"
description: "Unofficial AWS SDK and AWS Lambda runtime for the Blood language: a client for every AWS service, generated from AWS's Smithy models, on top of the AWS Common Runtime."
readmeQualityOk: true
url: "https://github.com/guizmaii-opensource/blood-aws"
homepage: "https://guizmaii-opensource.github.io/blood-aws/"
language: "Shell"
languages: ["Shell", "C"]
languagePcts: [57, 38]
topics: ["aws", "aws-sdk", "blood-lang", "sigv4", "smithy", "aws-lambda", "lambda-runtime"]
stars: 18
forks: 2
openIssues: 4
closedIssues: 30
watchers: 1
contributors: 2
recentReleases: 10
createdAt: "2026-12-24T06:36:37Z"
lastCommitAt: "2026-12-31T10:57:38Z"
lastReleaseAt: "2026-12-31T07:02:42Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 88
undervaluedScore: 55
maintainers: ["guizmaii", "baldram"]
openGraphImageUrl: "https://opengraph.githubassets.com/90863745d233da07f9deb13e25e3f49951c1ec5350873f7cb0265d9504c6bc19/guizmaii-opensource/blood-aws"
---

one client for each AWS service, generated from AWS's Smithy models and provided as a layer,<br>
  on top of the AWS Common Runtime, and a runtime that makes a Blood program an AWS Lambda function.

> **Warning**
>
> **On a pre-alpha language, and run against AWS itself in part.** Blood makes no compatibility
> promise, and this is written against 0.0.28. Since 1.7.0 the library has been run against AWS
> itself, by [a workflow that makes real things in a real account][site-aws-proof]: each of its
> seventeen parts has passed there, over three runs of 29 December 2026, in one account and one
> region, with the code of 1.7.0, and all but one, `refresh`, over three runs of 31 December 2026
> with the code of 2.0.0. The same sixteen passed in one run of that day with the code of 2.1.0.
> What no part covers has met AWS Emulator, AWS's own local emulator, or scripted peers alone,
> and the emulator still stands in for AWS on every push.
> Linux and macOS, and Windows inside a clone only. [Limits](#limits) has the rest, and
> [Compatibility][site-compatibility] says what 1.0.0 promises and what it cannot.
