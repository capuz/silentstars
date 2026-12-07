---
repo: "oviva-ag/ehealthid-relying-party"
name: "ehealthid-relying-party"
description: "OpenID Connect Relying Party for Germany's GesundheitsID (eHealthID)"
readmeQualityOk: true
url: "https://github.com/oviva-ag/ehealthid-relying-party"
language: "Java"
languages: ["Java"]
languagePcts: [80]
topics: ["keycloak", "oidc", "relying-party", "gesundheitsid"]
stars: 24
forks: 8
openIssues: 3
closedIssues: 14
watchers: 1
contributors: 13
recentReleases: 0
createdAt: "2024-01-30T10:10:01Z"
lastCommitAt: "2026-12-07T14:03:15Z"
lastReleaseAt: "2024-05-13T09:48:18Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 83
undervaluedScore: 45
maintainers: ["thomasrichner-oviva", "dependabot[bot]", "alivesalian-oviva"]
openGraphImageUrl: "https://opengraph.githubassets.com/7f63533c9b83b6b6773e6b5578d63dd3e8189008f2710863658defeac90754cd/oviva-ag/ehealthid-relying-party"
---

# OpenID Connect Relying Party for GesundheitsID (eHealthID)

The goal is to provide a simple standalone server exposing Germany's 'GesundheitsID' (eHealthID) as
a good old OpenID Connect Relying Party (OIDC RP).

Identity Providers such as Keycloak can link accounts with OIDC out-of-the-box

## State of Compatibility

### Productive Environment (PU)

In short:

- `IBM/Verimi` works well
- `Bitmarck/RISE` somewhat works

## Authentication Flow IDP / Relying Party

```mermaid
sequenceDiagram
    participant app as Mobile App
    participant idp as Your IDP
    participant rp as Relying Party
    app ->> idp: login
    idp -->> app: redirect to Relying Party (OIDC)
    app ->> rp: login
    note over app, rp: login via eHealthID handled by Relying Party (RP)
    rp -->> app: redirect to IDP with code
    app ->> idp: success, callback to IDP
    idp ->> rp: redeem code
    rp -->> idp: id_token
    idp -->> app: success! redirect
```
