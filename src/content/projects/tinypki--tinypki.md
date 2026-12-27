---
repo: "tinypki/tinypki"
name: "tinypki"
description: "Self-hosted mTLS gateway with its own CA, based on Step CA. Publish internal services for chosen people only, onboard them with invitations or SSO, revoke access at once."
readmeQualityOk: true
url: "https://github.com/tinypki/tinypki"
language: "Python"
languages: ["Python", "TypeScript"]
languagePcts: [68, 24]
topics: ["certificate-authority", "mtls", "x509", "access-control", "homelab", "pki", "reverse-proxy", "self-hosted", "step-ca", "zero-trust"]
stars: 30
forks: 2
openIssues: 0
closedIssues: 0
watchers: 0
contributors: 3
recentReleases: 5
createdAt: "2026-03-09T02:40:04Z"
lastCommitAt: "2026-12-27T18:27:33Z"
lastReleaseAt: "2026-12-27T18:29:14Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "release_machine"]
healthScore: 90
undervaluedScore: 49
maintainers: ["icedevml"]
openGraphImageUrl: "https://opengraph.githubassets.com/a3d7459f017e4fc77f8ca3b3ee85acb0358f2ff36a720d51d8e86641a6d99496/tinypki/tinypki"
---

# TinyPKI

**Self-hosted mTLS gateway with its own certificate authority.** Publish internal websites on the Internet, and let in only
collaborators and devices whose certificate you issued. For small businesses and home labs.

Say you want your coworkers to reach your internal services from anywhere, but don't want to make everybody install yet another VPN. Put
the services behind mTLS instead: whoever has no certificate from you doesn't get past the gateway, and those who have one just open
the website in their browser.

Collaborators get their client certificates entirely in a web application, with an invitation that you create for them, or by signing
in at GitHub, Google or your own identity provider (OpenID Connect or OAuth 2.0). You decide who can use which service, and revoking a
certificate ends the access with the next request. The certificates come from [Step CA](https://smallstep.com/docs/step-ca/), either
the bundled one or one that you already have.
