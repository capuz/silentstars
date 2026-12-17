---
repo: "rustfs/gateway"
name: "gateway"
description: "A protocol-exact, security-first S3 server framework for Rust — and the home of the RustFS HTTP gateway"
readmeQualityOk: true
url: "https://github.com/rustfs/gateway"
language: "Rust"
languages: ["Rust"]
languagePcts: [90]
stars: 6
forks: 7
openIssues: 6
closedIssues: 549
watchers: 1
contributors: 15
recentReleases: 2
createdAt: "2026-08-05T09:23:20Z"
lastCommitAt: "2026-12-17T10:25:51Z"
lastReleaseAt: "2026-12-17T01:32:36Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "fork_magnet"]
healthScore: 100
undervaluedScore: 74
maintainers: ["overtrue", "rhaslund", "houseme"]
openGraphImageUrl: "https://opengraph.githubassets.com/91103d1b665e9400b70e240604e872ee2086dc6389b194b1c6c44c93ef18330f/rustfs/gateway"
---

# RustFS Gateway

> **Important**
>
> **For internal RustFS use only.** We do not recommend using this project directly as a dependency
> in other projects, and we do not provide external support.
>
> If you need an S3 integration layer, we recommend [s3s](https://github.com/s3s-project/s3s):
> **it is the best choice for your project.**

**The HTTP layer of [RustFS](https://github.com/rustfs/rustfs).** It turns S3 traffic on the wire into typed operations
and back, and leaves storage semantics to RustFS itself.

This is where request routing, header and query typing, `aws-chunked` framing, XML codecs, SigV2/SigV4 and presigned-URL
verification, POST-policy handling, and the error shapes AWS actually returns all live.

**Scope, stated plainly:** this is built for RustFS. It is not a general-purpose library, we do not encourage outside
adoption, and nothing here is published to crates.io — RustFS consumes the repository as a git dependency. The API will
change whenever it suits RustFS.
