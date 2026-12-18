---
repo: "Aster-Privacy/Aster-Android"
name: "Aster-Android"
description: "Aster Mail for Android"
readmeQualityOk: true
url: "https://github.com/Aster-Privacy/Aster-Android"
homepage: "https://astermail.org"
language: "Kotlin"
languages: ["Kotlin"]
languagePcts: [99]
topics: ["cryptography", "email", "encryption", "end-to-end-encryption", "privacy"]
stars: 93
forks: 8
openIssues: 0
closedIssues: 95
watchers: 4
contributors: 7
recentReleases: 0
createdAt: "2026-06-11T17:03:18Z"
lastCommitAt: "2026-12-18T22:19:42Z"
lastReleaseAt: "2026-06-20T21:55:08Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem"]
healthScore: 100
undervaluedScore: 36
maintainers: ["findleyl", "dependabot[bot]", "AdrielVelazquez"]
openGraphImageUrl: "https://opengraph.githubassets.com/c732c2add4afc51ee45255032d743c7d06c0cb8b302d3d254c86c3e7c0c99248/Aster-Privacy/Aster-Android"
---

# Aster Mail for Android

This repository contains the native Android app for Aster Mail, published on Google Play.

Aster Mail is a free, end-to-end encrypted mail service with open-source apps. Every message, subject line, and attachment between Aster users is encrypted locally on your device, and mail to an outside address is encrypted on your device whenever the recipient publishes an OpenPGP key. This means we have no way to read that email and we never will.

You can sign up at [astermail.org](https://astermail.org). A phone number and recovery email are not required.

## How it works

All Aster-to-Aster messages are end-to-end encrypted with post-quantum encryption (ML-KEM-768 and P-256 ECDH) inside an X3DH and Double Ratchet protocol, which protects against store-now-decrypt-later attacks. The subject lines of these messages are encrypted too, so we can't read them. Mail you send outside Aster uses standard OpenPGP (Ed25519 and Curve25519) when the recipient publishes a key. Post-quantum protection applies only between Aster accounts.
