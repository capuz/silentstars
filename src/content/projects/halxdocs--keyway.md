---
repo: "HalxDocs/keyway"
name: "keyway"
description: "Self-hosted Enterprise SSO for Go — one OAuth2-style flow in your app, SAML/OIDC to customer IdPs. Static binary, SQLite, zero infra. MIT."
readmeQualityOk: true
url: "https://github.com/HalxDocs/keyway"
language: "Go"
languages: ["Go"]
languagePcts: [78]
topics: ["auth0", "authentication", "docker", "enterprise", "go", "identity", "oauth2", "oidc", "okta", "saml"]
stars: 9
forks: 0
openIssues: 0
closedIssues: 1
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-09-12T18:39:04Z"
lastCommitAt: "2026-12-07T10:35:49Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 87
undervaluedScore: 50
maintainers: ["HalxDocs"]
openGraphImageUrl: "https://opengraph.githubassets.com/28fa16a49999153493b12a6ffd6493bfc9561e9f36444c80b6fd53a313271941/HalxDocs/keyway"
---

# Keyway — Enterprise SSO in a single binary

> **One login flow in your app. SAML or OIDC to each customer's IdP. No infrastructure to babysit.**

Keyway is a self-hosted Enterprise SSO connector for Go. Your app talks to Keyway with one simple OAuth2-style flow. Keyway talks to each customer's identity provider (Okta, Auth0, Google, Azure AD) in whatever language it speaks — SAML or OIDC — and hands your app back the same clean identity every time: `{email, name, groups}`.

Single static Go binary. SQLite by default. Zero required infrastructure. MIT licensed.

---

## Why does this exist?

Every enterprise customer says the same thing: *"We love your app, but our employees must log in with our SSO."*

Without Keyway, that means:

- Learning SAML XML signatures **and** OIDC token verification,
- Storing every customer's secrets safely,
- Handling redirects, nonces, replay attacks, expiring codes,
- Doing it again for the next customer with a different IdP.

With Keyway, your app does this — once, forever:
