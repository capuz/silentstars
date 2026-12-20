---
repo: "shipmonk-rnd/passkeys"
name: "passkeys"
description: "zero dependency spec-compliant passkey library for php"
readmeQualityOk: true
url: "https://github.com/shipmonk-rnd/passkeys"
language: "PHP"
languages: ["PHP"]
languagePcts: [96]
stars: 29
forks: 0
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 7
recentReleases: 4
createdAt: "2026-07-06T20:15:37Z"
lastCommitAt: "2026-12-20T09:36:31Z"
lastReleaseAt: "2026-12-08T07:57:35Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 93
undervaluedScore: 31
maintainers: ["JanTvrdik", "janedbal"]
openGraphImageUrl: "https://opengraph.githubassets.com/4720821957615479eb7d923fc45606577e4792fa20d91d6615c1ec06643a9e05/shipmonk-rnd/passkeys"
---

# Passkeys for PHP

A from-scratch, spec-compliant [WebAuthn Level 3](https://www.w3.org/TR/webauthn-3/) **passkey** library for PHP.

- 🔑 **Easy-to-use:** wire four methods to four HTTP endpoints
- 🔧 **Full control:** the low-level WebAuthn API is public too
- 🕸️ **Zero dependencies:** only PHP and `ext-openssl`
- 🧪 **100 % code coverage:** enforced in CI
- 🔬 **PHPStan max level:** strict rules, zero ignores

The intended entry point is the high-level **`ShipMonk\Passkeys\PasskeyFlow`**: construct it with
your relying party identity and two small storage interfaces, wire its four methods to four HTTP
endpoints, and you have passkey registration and discoverable sign-in, including autofill.
Everything beneath it (the `RelyingParty` ceremony engine, response parsing, COSE/CBOR primitives)
is public but considered [low-level API](#low-level-api).

## Requirements

- **64-bit PHP 8.4+**
- `ext-openssl` built with **OpenSSL 3.0+** for Ed25519 and Ed448 support
- **OpenSSL 3.5+** for the post-quantum [ML-DSA](#post-quantum-passkeys-ml-dsa) algorithms (offered only when available)

## Installation

```sh
composer require shipmonk/passkeys
```
