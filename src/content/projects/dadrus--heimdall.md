---
repo: "dadrus/heimdall"
name: "heimdall"
description: "A cloud native Identity Aware Proxy and Access Control Decision service"
readmeQualityOk: true
url: "https://github.com/dadrus/heimdall"
homepage: "https://dadrus.github.io/heimdall/"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["api-gateway", "authentication", "authorization", "golang", "oauth2", "openid-connect", "policy-enforcement", "access-control", "access-management", "auth-api"]
stars: 268
forks: 37
openIssues: 50
closedIssues: 307
watchers: 5
contributors: 26
recentReleases: 0
createdAt: "2022-04-12T08:54:37Z"
lastCommitAt: "2026-12-16T01:01:17Z"
lastReleaseAt: "2023-06-07T00:30:58Z"
status: "thriving"
tags: ["solo_builder", "needs_contributors", "funded"]
healthScore: 91
undervaluedScore: 27
maintainers: ["dadrus"]
openGraphImageUrl: "https://opengraph.githubassets.com/c9a911b86c50c6b1d5aeda249bfc3a16ba2be929635e58423eab5d10fe591dec/dadrus/heimdall"
fundingLinks: ["GITHUB:https://github.com/dadrus", "OPEN_COLLECTIVE:https://opencollective.com/heimdall-proxy"]
discussionCount: 6
---

# Heimdall

**A cloud native Identity Aware Proxy and Access Control Decision service.**

Heimdall is a general-purpose Policy Enforcement Point (PEP) for HTTP services, designed for Zero Trust architectures as described in [NIST SP 800-207](https://csrc.nist.gov/pubs/sp/800/207/final). It combines authentication and authorization in a configurable pipeline, keeps access control close to the protected resource, and can provide services with trusted context derived from the authenticated subject and authorization process — without coupling them to concrete authentication protocols, identity providers, or authorization systems.

Heimdall can either:

* expose its access control decisions to an existing proxy, ingress controller, API gateway, or service mesh; or
* enforce them directly by proxying requests to the protected service, commonly as a sidecar or in front of a small group of services.

## How it works

Incoming requests are matched against declarative rules and processed by a configurable pipeline. A successful processing path typically looks like this:
