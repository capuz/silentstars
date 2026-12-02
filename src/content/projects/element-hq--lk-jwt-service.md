---
repo: "element-hq/lk-jwt-service"
name: "lk-jwt-service"
description: "Minimal service to issue LiveKit JWTs for MatrixRTC"
readmeQualityOk: true
url: "https://github.com/element-hq/lk-jwt-service"
language: "Rust"
languages: ["Rust"]
languagePcts: [100]
stars: 128
forks: 43
openIssues: 16
closedIssues: 34
watchers: 8
contributors: 63
recentReleases: 0
createdAt: "2023-06-07T14:03:25Z"
lastCommitAt: "2026-12-02T09:24:10Z"
lastReleaseAt: "2026-01-15T15:46:20Z"
status: "thriving"
tags: ["needs_contributors"]
healthScore: 89
undervaluedScore: 44
maintainers: ["Johennes", "renovate[bot]", "barodeur"]
openGraphImageUrl: "https://opengraph.githubassets.com/a1ceb32faafd3dd4f8f3e4bf6bb7cf71618459f69956e17024086479877e28a9/element-hq/lk-jwt-service"
---

# 🎥 LiveKit Authorization Service

The **LiveKit Authorization Service** bridges Matrix and LiveKit, handling
authentication, room creation and delegated delayed leave management when needed.

## 📌 When to Use

As per [MSC4195](https://github.com/matrix-org/matrix-spec-proposals/pull/4195),
the connection between Matrix Clients and the LiveKit SFU is mediated by the homeserver.
Homeservers can integrate lk-jwt-service as an application service to serve the
LiveKit-related endpoints without adopting LiveKit as a dependency in the codebase.

For backwards compatibility, the service also supports the deprecated endpoints
from prior versions of the MSC. These endpoints are the only ones served when
lk-jwt-service is running in standalone mode, that is, _not_ as an application
service.

> **Caution**
>
> Not running as an application service is deprecated and support for it will be removed
> in future versions. It is strongly recommended to operate the service as an application
> service.
