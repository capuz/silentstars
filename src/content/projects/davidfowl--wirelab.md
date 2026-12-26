---
repo: "davidfowl/wirelab"
name: "wirelab"
description: "The most secure and performant http server and client."
readmeQualityOk: true
url: "https://github.com/davidfowl/wirelab"
language: "Python"
languages: ["Python"]
languagePcts: [60]
stars: 86
forks: 5
openIssues: 24
closedIssues: 230
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-12-26T02:48:49Z"
lastCommitAt: "2026-12-26T10:29:31Z"
status: "thriving"
tags: ["under_pressure"]
healthScore: 88
undervaluedScore: 32
maintainers: ["davidfowl", "claude"]
openGraphImageUrl: "https://opengraph.githubassets.com/cfe2cb9cf39f6b1c2ae1f8b3c538b41c1dcb4e8a454c33c634e26c61d9632b8c/davidfowl/wirelab"
---

# WireLab

This is a science project. How far can we get toward a bug-free HTTP/1.1 server if we write down the rules, prove what we can and deliberately break the code to see what we missed?

We're building servers and clients from scratch over TCP in **C# (.NET 11), Blood and Rattle**. They share a [specification](https://github.com/davidfowl/wirelab/blob/HEAD/spec) and a [conformance suite](https://github.com/davidfowl/wirelab/blob/HEAD/conformance). Each library handles framing, connection reuse and request ordering. Applications supply the handlers.

**Strict on purpose.** We do not support some things HTTP/1.1 allows, such as chunk extensions, folded fields and bare line feeds, because of their history in published CVEs. We have no old clients to keep working. [What we refuse, and why](https://github.com/davidfowl/wirelab/blob/HEAD/spec/NOT-SUPPORTED.md).

**Experimental.** The [production readiness checklist](https://github.com/davidfowl/wirelab/blob/HEAD/docs/READINESS.md) and [issue tracker](https://github.com/davidfowl/wirelab/issues/1) show what's still open.

This project isn’t accepting contributions.
