---
repo: "dvsekhvalnov/jose2go"
name: "jose2go"
description: "Golang (GO) implementation of Javascript Object Signing and Encryption specification"
readmeQualityOk: true
url: "https://github.com/dvsekhvalnov/jose2go"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["jwt", "jose", "json", "jwa", "jwe", "jws", "jwt-authentication", "jwt-token", "jwt-auth", "openid"]
stars: 186
forks: 30
openIssues: 1
closedIssues: 29
watchers: 11
contributors: 7
recentReleases: 0
createdAt: "2014-08-11T13:37:51Z"
lastCommitAt: "2026-12-29T17:47:17Z"
status: "thriving"
tags: ["solo_builder", "legacy_hero"]
healthScore: 88
undervaluedScore: 36
maintainers: ["dvsekhvalnov"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/22840252/f95484b2-831b-424e-8042-8974314fa2f9"
---

# Golang (GO) Javascript Object Signing and Encryption (JOSE) and JSON Web Token (JWT) implementation

Pure Golang (GO) library for generating, decoding and encrypting [JSON Web Tokens](https://tools.ietf.org/html/rfc7519). Zero dependency, relies only
on standard library.

Supports full suite of signing, encryption and compression algorithms defined by [JSON Web Algorithms](https://tools.ietf.org/html/draft-ietf-jose-json-web-algorithms-31) as of July 4, 2014 version.

Extensively unit tested and cross tested (100+ tests) for compatibility with [jose.4.j](https://bitbucket.org/b_c/jose4j/wiki/Home), [Nimbus-JOSE-JWT](https://bitbucket.org/nimbusds/nimbus-jose-jwt/wiki/Home), [json-jwt](https://github.com/nov/json-jwt) and
[jose-jwt](https://github.com/dvsekhvalnov/jose-jwt) libraries.

## Status
Used in production. GA ready. Current version is 1.18.

## Important
v1.18 Bugfix release [ECDH-ES APV/APU agreement parameters](https://github.com/dvsekhvalnov/jose2go/issues/52)

v1.17 Bugfix release 

v1.16 [AesCbcHmac.Decrypt not validating IV length](https://github.com/dvsekhvalnov/jose2go/security/advisories/GHSA-5w9c-c5p5-hx3x)
