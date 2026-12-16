---
repo: "sergiught/auth0-mock"
name: "auth0-mock"
description: "Drop-in mock Auth0 HTTP API for tests and local dev — real RS256 JWTs, 400+ Management API endpoints, no code changes required."
readmeQualityOk: true
url: "https://github.com/sergiught/auth0-mock"
homepage: "https://sergiu.dev/auth0-mock/"
language: "Go"
languages: ["Go"]
languagePcts: [83]
topics: ["auth0", "ci", "golang", "jwt", "oauth2", "testing", "mock-server", "oidc", "okta", "test-fixtures"]
stars: 11
forks: 0
openIssues: 1
closedIssues: 7
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2024-04-01T16:40:33Z"
lastCommitAt: "2026-12-16T14:46:07Z"
lastReleaseAt: "2026-06-25T10:02:58Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 92
undervaluedScore: 73
maintainers: ["sergiught", "renovate[bot]"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/780516775/29aaffac-ab7c-464d-817d-27e1874592cc"
discussionCount: 1
---

# auth0-mock

A drop-in mock of Auth0's HTTP API (Authentication + Management) that you can point any Auth0-using service at, with no code changes.

Real RS256 JWTs. 480+ Management API endpoints that can remember what you create. Runtime claim and permission injection. MFA, PKCE, OIDC discovery. A live web UI. HTTP and HTTPS.

[Quick start](#-quick-start) · [What's mocked](https://sergiu.dev/auth0-mock/reference/whats-mocked/) · [Recipes](https://sergiu.dev/auth0-mock/guides/stubbing/) · [Architecture](https://sergiu.dev/auth0-mock/reference/architecture/) · [Contributing](https://github.com/sergiught/auth0-mock/blob/HEAD/CONTRIBUTING.md)

📖 **Docs:** https://sergiu.dev/auth0-mock/

## ✨ What is this?

A self-contained Go service that looks and behaves like Auth0 to a calling client:
