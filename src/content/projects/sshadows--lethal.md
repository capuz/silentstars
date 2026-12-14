---
repo: "SShadowS/LethAL"
name: "LethAL"
description: "Mutation testing for Microsoft Dynamics 365 Business Central AL"
readmeQualityOk: true
url: "https://github.com/SShadowS/LethAL"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [96]
stars: 13
forks: 3
openIssues: 2
closedIssues: 50
watchers: 0
contributors: 5
recentReleases: 0
createdAt: "2026-07-28T10:07:21Z"
lastCommitAt: "2026-12-14T19:54:14Z"
lastReleaseAt: "2026-08-17T21:21:24Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 99
undervaluedScore: 51
maintainers: ["SShadowS"]
openGraphImageUrl: "https://opengraph.githubassets.com/3a193894844f78d517dd2ae050145e6b89f4096b8d3824ee44007d8421d6ac86/SShadowS/LethAL"
---

# LethAL

Mutation testing for Microsoft Dynamics 365 Business Central AL code. It tells you which of your AL tests actually catch bugs.

> **Alpha.** The tool is honest about its limits rather than complete. See [Limits](#limits) before
> quoting a score. Read [`CHANGELOG.md`](https://github.com/SShadowS/LethAL/blob/HEAD/CHANGELOG.md) for what shipped and what did not.

## What it does

LethAL makes small, deliberate breakages in your AL code (flips a `<` to `<=`, empties a block, drops a `TestField`, changes a return value), then runs your tests against each one. A test suite that stays green while the code is broken is not protecting you.

The technique is called **mutation testing**, and it is long established outside the BC world; what
is new here is the AL implementation, not the idea. It answers a question a coverage report cannot:
coverage tells you a line **ran**, mutation tells you a line is **checked**. If the line's behaviour
can change and every test still passes, running it proved less than the coverage number suggested.
