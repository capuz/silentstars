---
repo: "c2FmZQ/tlsproxy"
name: "tlsproxy"
description: "TLSPROXY is a TLS termination proxy that provides automatic TLS encryption for various network services. It supports SSO, client authentication, and can act as a web server or reverse proxy."
readmeQualityOk: true
url: "https://github.com/c2FmZQ/tlsproxy"
language: "Go"
languages: ["Go"]
languagePcts: [95]
topics: ["tls-proxy", "reverse-proxy", "tlspassthrough", "oidc", "sso", "passkeys", "pki", "http3", "quic", "self-hosted"]
stars: 108
forks: 6
openIssues: 2
closedIssues: 9
watchers: 2
contributors: 4
recentReleases: 0
createdAt: "2023-06-19T18:01:26Z"
lastCommitAt: "2026-11-30T19:30:38Z"
lastReleaseAt: "2023-07-22T17:22:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 89
undervaluedScore: 38
maintainers: ["rthellend"]
openGraphImageUrl: "https://opengraph.githubassets.com/db37a6623686dfbd4844d0963bee442bee9c921ca7dd9fc9468423e62b38dc13/c2FmZQ/tlsproxy"
discussionCount: 1
---

# TLSPROXY

- [1. Overview](#1-overview)
- [2. Installation](#2-installation)
  - [From Source](#from-source)
  - [Docker Image](#docker-image)
  - [Precompiled Binaries](#precompiled-binaries)
  - [Verifying Signatures](#verifying-signatures)
- [3. Configuration](#3-configuration)
  - [`config.yaml` Structure](#configyaml-structure)
  - [Backend Configuration (`Backend` Object)](#backend-configuration-backend-object)
    - [SSORule Object](#ssorule-object)
    - [LocalOIDCServer Object](#localoidcserver-object)
      - [LocalOIDCClient Object](#localoidcclient-object)
      - [LocalOIDCRewriteRule Object](#localoidcrewriterule-object)
    - [TrustedIssuer Object](#trustedissuer-object)
  - [Identity Provider Configuration](#identity-provider-configuration)
  - [Group and Member Objects](#group-and-member-objects)
    - [`Group` Object](#group-object)
    - [`Member` Object](#member-object)
  - [PKI Configuration (`ConfigPKI`)](#pki-configuration-configpki)
  - [SSH Certificate Authority Configuration (`ConfigSSHCertificateAuthority`)](#ssh-certificate-authority-configuration-configsshcertificateauthority)
  -…
