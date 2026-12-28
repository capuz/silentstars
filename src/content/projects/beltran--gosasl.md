---
repo: "beltran/gosasl"
name: "gosasl"
description: "SASL library for go"
readmeQualityOk: true
url: "https://github.com/beltran/gosasl"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["sasl", "golang"]
stars: 17
forks: 11
openIssues: 0
closedIssues: 3
watchers: 2
contributors: 6
recentReleases: 1
createdAt: "2018-08-11T21:35:38Z"
lastCommitAt: "2026-12-28T14:38:19Z"
lastReleaseAt: "2026-12-28T12:46:18Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero", "fork_magnet"]
healthScore: 99
undervaluedScore: 48
maintainers: ["beltran"]
openGraphImageUrl: "https://opengraph.githubassets.com/8dd238118c9f67724e8d8c28dd9ae882164033bc8af685956285297f52242370/beltran/gosasl"
---

# Go SASL library

gosasl is a library for different SASL mechanisms. Only GSSAPI supports a QOP higher than auth. These are the ones
that are implemented:

| Mechanism | How to create it |
| --- | --- |
| GSSAPI | `NewGSSAPIMechanism(service)` |
| SCRAM-SHA-1 | `NewScramSHA1Mechanism(username, password)` |
| SCRAM-SHA-256 | `NewScramSHA256Mechanism(username, password)` |
| SCRAM-SHA-512 | `NewScramSHA512Mechanism(username, password)` |
| SCRAM-SHA-1-PLUS | `NewScramSHA1PlusMechanism(username, password, binding)` |
| SCRAM-SHA-256-PLUS | `NewScramSHA256PlusMechanism(username, password, binding)` |
| SCRAM-SHA-512-PLUS | `NewScramSHA512PlusMechanism(username, password, binding)` |
| OAUTHBEARER | `NewOAuthBearerMechanism(username, token)` |
| XOAUTH2 | `NewXOAuth2Mechanism(username, token)` |
| EXTERNAL | `NewExternalMechanism()` |
| DIGEST-MD5 | `NewDigestMD5Mechanism(service, username, password)` |
| CRAM-MD5 | `NewCramMD5Mechanism(username, password)` |
| PLAIN | `NewPlainMechanism(username, password)` |
| LOGIN | `NewLoginMechanism(username, password)` |
| ANONYMOUS | `NewAnonymousMechanism()` |
