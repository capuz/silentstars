---
repo: "openndx/openndx"
name: "openndx"
description: "Open National Data Exchange (OpenNDX) by Lanka Software Foundation"
readmeQualityOk: true
url: "https://github.com/openndx/openndx"
homepage: "https://openndx.github.io/openndx/"
language: "Go"
languages: ["Go", "TypeScript"]
languagePcts: [66, 29]
topics: ["go", "golang", "react-ts-tailwindcss", "data-exchange-framework"]
stars: 10
forks: 16
openIssues: 67
closedIssues: 324
watchers: 1
contributors: 10
recentReleases: 6
createdAt: "2025-07-21T08:07:50Z"
lastCommitAt: "2026-12-16T09:06:36Z"
lastReleaseAt: "2026-12-05T16:09:57Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 96
undervaluedScore: 96
maintainers: ["sthanikan2000", "dependabot[bot]", "RuhanRandula"]
openGraphImageUrl: "https://opengraph.githubassets.com/1d360f2db381b235c1edc50499933f0b5a4e569833d4936b4522d904eaf37e54/openndx/openndx"
discussionCount: 1
---

# OpenNDX

Open National Data Exchange (OpenNDX) is an open-source data exchange platform by Lanka Software Foundation. A data consumer sends one query, and OpenNDX checks the consumer's access, gets the data owner's consent where required, fetches the data from the organizations that hold it, and returns one merged answer.

## Who it's for

- **Data consumers:** applications that need data held by other organizations. They send one GraphQL query instead of integrating with each organization.
- **Data providers:** organizations that hold the data. OpenNDX queries each provider over GraphQL, so a provider whose system has only a REST API puts a GraphQL adapter in front of it, as one of the [sample providers](https://github.com/openndx/openndx/blob/HEAD/dev/README.md) does.
- **Data owners:** the people the data is about. They approve, reject or revoke consent in the Consent Portal.
- **Operators and members:** the organization that runs an exchange, and the member organizations that register their providers' schemas and their consumers' applications with the `ondx` CLI or the management API.
