---
repo: "jrduncans/timeturner"
name: "timeturner"
description: "Command line utility for manipulating date-time strings"
readmeQualityOk: true
url: "https://github.com/jrduncans/timeturner"
language: "Rust"
languages: ["Rust"]
languagePcts: [97]
topics: ["cli", "datetime", "rust", "timestamps"]
stars: 5
forks: 0
openIssues: 0
closedIssues: 4
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2019-10-19T21:17:06Z"
lastCommitAt: "2026-12-14T18:51:39Z"
lastReleaseAt: "2022-05-23T05:12:27Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 93
undervaluedScore: 71
maintainers: ["jrduncans", "dependabot[bot]", "renovate[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/849409744a0bc6e868fab7af5f3ff46242c074dd085266f9cabdd3d7622325c2/jrduncans/timeturner"
---

# timeturner

Command line utility for manipulating date-time strings

## Installation

To install with **Homebrew**:

`brew install jrduncans/timeturner/timeturner`

To install with **mise**:

`mise use -g github:jrduncans/timeturner`

To install with **cargo**:

`cargo install timeturner`

For use in **Alfred** download the [latest release](https://github.com/jrduncans/timeturner/releases/latest)

## Usage

`timeturner 1575149020890`

```text
2019-11-30T21:23:40.890Z
2019-11-30T13:23:40.890-08:00
1575149020890
3years 3months 21days 22h 29m 35s 867ms ago
```

`timeturner 2019-11-30T13:27:45-08:00`

```text
2019-11-30T21:27:45.000Z
2019-11-30T13:27:45.000-08:00
1575149265000
3years 3months 21days 22h 29m 13s 981ms ago
```

`timeturner '03 Feb 2020 01:03:10.534'`

```text
2020-02-03T01:03:10.534Z
2020-02-02T17:03:10.534-08:00
1580691790534
3years 1month 18days 16h 1m 26s 481ms ago
```

`timeturner 1575149020890 -d days`

```text
2019-11-30T21:23:40.890Z
2019-11-30T13:23:40.890-08:00
1575149020890
3years 3months 21days 22h 34m 3s 15ms ago
1209.0 days ago
```
