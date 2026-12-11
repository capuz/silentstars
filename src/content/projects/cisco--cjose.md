---
repo: "cisco/cjose"
name: "cjose"
description: "C library implementing the Javascript Object Signing and Encryption (JOSE)"
readmeQualityOk: true
url: "https://github.com/cisco/cjose"
language: "C"
languages: ["C"]
languagePcts: [97]
stars: 124
forks: 77
openIssues: 8
closedIssues: 55
watchers: 13
contributors: 23
recentReleases: 1
createdAt: "2016-03-14T21:38:19Z"
lastCommitAt: "2026-12-11T19:58:58Z"
lastReleaseAt: "2026-09-13T22:03:52Z"
status: "thriving"
tags: ["legacy_hero", "fork_magnet"]
healthScore: 91
undervaluedScore: 50
maintainers: ["zandbelt", "TheStormN", "balthorium"]
openGraphImageUrl: "https://opengraph.githubassets.com/a5ea56522837419eaa74f37de850c763e0bcc2af0e0a2c27d17d1e0e7fcf0d30/cisco/cjose"
---

# cjose #

Implementation of JOSE for C/C++

## Supported Algorithms ##

JWS signing algorithms (`alg`):

| Identifier | Algorithm | Requires |
|------------|-----------|----------|
| `HS256`, `HS384`, `HS512` | HMAC with SHA-2 | |
| `RS256`, `RS384`, `RS512` | RSASSA-PKCS1-v1_5 with SHA-2 | |
| `PS256`, `PS384`, `PS512` | RSASSA-PSS with SHA-2 | |
| `ES256`, `ES384`, `ES512` | ECDSA with P-256, P-384 and P-521 | |
| `ES256K` | ECDSA with secp256k1 | OpenSSL built with `secp256k1` |
| `Ed25519`, `Ed448` | EdDSA (RFC 9864) | |
| `ML-DSA-44`, `ML-DSA-65`, `ML-DSA-87` | ML-DSA (RFC 9964, US NIST FIPS 204) | build option `CJOSE_ENABLE_ML_DSA`, OpenSSL >= 3.5 |

The polymorphic `EdDSA` identifier of RFC 8037, deprecated by RFC 9864, and
`none` are not accepted.

The ML-DSA algorithms sign with the `AKP` key type of RFC 9964. They are pure
ML-DSA over the JWS signing input, with the empty context string RFC 9964
requires; HashML-DSA is not part of that specification and is not offered.

JWE key management algorithms (`alg`):
