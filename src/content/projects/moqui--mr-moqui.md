---
repo: "moqui/mr-moqui"
name: "mr-moqui"
description: "Modern Rust Moqui Framework - from DB to web/RTC - for Desktop, Mobile, and Server (Front, Edge, and Local)"
readmeQualityOk: true
url: "https://github.com/moqui/mr-moqui"
homepage: "https://moqui.org"
language: "Rust"
languages: ["Rust", "JavaScript"]
languagePcts: [75, 22]
topics: ["cups", "entity-framework", "imap-client", "javascript", "moqui", "moqui-framework", "oauth2", "oidc", "opensearch", "pdf"]
stars: 10
forks: 3
openIssues: 8
closedIssues: 9
watchers: 3
contributors: 11
recentReleases: 0
createdAt: "2026-10-10T00:17:41Z"
lastCommitAt: "2026-12-07T12:08:56Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 90
undervaluedScore: 49
maintainers: ["jonesde", "acetousk"]
openGraphImageUrl: "https://opengraph.githubassets.com/0f3dd86784e2432474d0c951a1721a1ad14cb5d5f2b7536fba0f788a8eb865b2/moqui/mr-moqui"
---

# MR Moqui - Modern Rust Moqui Framework

> **Not ready for production (before 0.1.0).** MR Moqui is in early design and development. Until the first release,
> the 0.1.0 series:
>
> - **Stability.** The data model (entities, their groups and fields) and the storage layout (databases, schemas,
>   where files are kept) are not stable. They change without migrations, and a database from an earlier build may
>   need to be emptied and loaded again (`./moq clean-db`, `./moq load`).
> - **Security.** Run it only on development machines, with no real business data or credentials, and do not expose
>   it to the internet. The first security review is finished (every finding fixed, accepted, refuted or carried to
>   [plans/Remaining-Work.md](https://github.com/moqui/mr-moqui/blob/HEAD/plans/Remaining-Work.md#sessions-notifications-and-security), 2026-11-27); its register
>   is [plans/archive/Security-Review.md](https://github.com/moqui/mr-moqui/blob/HEAD/plans/archive/Security-Review.md) and its map
>   [docs/security/](https://github.com/moqui/mr-moqui/blob/HEAD/docs/security/Attack-Surface.md).
