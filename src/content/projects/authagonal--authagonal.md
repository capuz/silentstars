---
repo: "authagonal/authagonal"
name: "authagonal"
description: "OIDC provider + SAML SP backed by Azure Table Storage"
readmeQualityOk: true
url: "https://github.com/authagonal/authagonal"
homepage: "https://authagonal.github.io/authagonal/"
language: "C#"
languages: ["C#"]
languagePcts: [95]
stars: 9
forks: 1
openIssues: 0
closedIssues: 20
watchers: 0
contributors: 2
recentReleases: 0
createdAt: "2026-03-26T13:49:46Z"
lastCommitAt: "2027-01-02T09:43:06Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 96
undervaluedScore: 68
maintainers: ["worldspawn"]
openGraphImageUrl: "https://opengraph.githubassets.com/a7f21f222d902ee27fd3ee7473d863813be35f7dfe8dd4dc757f1a7791673fda/authagonal/authagonal"
---

The open, self-hostable identity server for .NET teams, a fully-featured alternative to Duende IdentityServer and Auth0 that **you** run. API-only ASP.NET Core server + React login SPA, shipped as a single Docker image, or embedded as a library in your own ASP.NET project. Built on a custom OIDC/OAuth2 protocol implementation, no OpenIddict or Duende dependency.

> ### ☁️ Don't want to run it yourself?
> **[Authagonal Cloud](https://authagonal.io)** is the fully-managed version, multi-tenant SSO, SCIM, MFA, custom domains, and a management portal, with **every feature on every plan and no per-connection SSO fees**. Self-host the OSS here, or let us operate it → **[authagonal.io](https://authagonal.io)**

## Quick Start

```bash
docker compose up
```

This starts the auth server on `http://localhost:8080` with an Azurite storage emulator.
