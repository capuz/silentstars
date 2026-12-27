---
repo: "davidfowl/wirelab"
name: "wirelab"
description: "The most secure and performant http server and client."
readmeQualityOk: true
url: "https://github.com/davidfowl/wirelab"
language: "Python"
languages: ["Python"]
languagePcts: [67]
stars: 173
forks: 12
openIssues: 24
closedIssues: 319
watchers: 2
contributors: 2
recentReleases: 0
createdAt: "2026-12-26T02:48:49Z"
lastCommitAt: "2026-12-27T16:45:31Z"
status: "thriving"
tags: ["solo_builder", "under_pressure"]
healthScore: 89
undervaluedScore: 29
maintainers: ["davidfowl"]
openGraphImageUrl: "https://opengraph.githubassets.com/9169fab81d1b874451796d1c13b909981b44ba3082c94bccc43974d55ee8c1ad/davidfowl/wirelab"
---

# WireLab

This is a science project. How far can we get toward a bug-free HTTP/1.1 server if we write down the rules, prove what we can and deliberately break the code to see what we missed?

We're building HTTP/1.1 servers from scratch over TCP in **C# (.NET 11), Blood, Rattle and [C17](https://github.com/davidfowl/wirelab/blob/HEAD/src/c)**. C#, Blood and Rattle also have clients. They share a [specification](https://github.com/davidfowl/wirelab/blob/HEAD/spec) and a [conformance suite](https://github.com/davidfowl/wirelab/blob/HEAD/conformance). Each library handles framing, connection reuse and request ordering. Applications supply the handlers.

**Strict on purpose.** We do not support some things HTTP/1.1 allows, such as chunk extensions, folded fields and bare line feeds, because of their history in published CVEs. We have no old clients to keep working. [What we refuse, and why](https://github.com/davidfowl/wirelab/blob/HEAD/spec/NOT-SUPPORTED.md).

**Experimental.** The [production readiness checklist](https://github.com/davidfowl/wirelab/blob/HEAD/docs/READINESS.md) and [issue tracker](https://github.com/davidfowl/wirelab/issues/1) show what's still open.
