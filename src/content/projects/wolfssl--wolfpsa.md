---
repo: "wolfSSL/wolfPSA"
name: "wolfPSA"
description: "Mbed TLS compatible API backed by wolfCrypt, wolfSSL's crypto library. Implements the PSA Crypto API and TF-PSA-Crypto interfaces for existing Mbed TLS applications, from embedded devices to the cloud."
readmeQualityOk: true
url: "https://github.com/wolfSSL/wolfPSA"
homepage: "https://www.wolfssl.com/"
language: "C"
languages: ["C"]
languagePcts: [96]
topics: ["c-library", "cipher-suites", "cryptography", "cryptography-api", "dtls", "embedded-systems", "encryption", "fips", "iot", "mbedtls"]
stars: 6
forks: 9
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 16
recentReleases: 1
createdAt: "2025-12-22T18:42:10Z"
lastCommitAt: "2026-12-22T12:55:28Z"
lastReleaseAt: "2026-10-01T14:13:17Z"
status: "thriving"
tags: ["fork_magnet"]
healthScore: 90
undervaluedScore: 89
maintainers: ["padelsbach", "Frauschi", "danielinux"]
openGraphImageUrl: "https://opengraph.githubassets.com/531a49b9089e734d8e16f5577352d3acbe73a04c69dce526c615232987936289/wolfSSL/wolfPSA"
---

# wolfPSA

wolfPSA provides the Mbed TLS 4.x API on top of wolfCrypt, wolfSSL's crypto
library. Built with `MBEDTLS_COMPAT=1` against wolfSSL 5.9.6 or later, it lets
applications written for Mbed TLS 4.x build without source changes and link
`libwolfpsa.a` in place of Mbed TLS's libraries. Parts of the API are not
available yet, such as server session tickets and DTLS, and some behave
differently: see [coming soon][soon] and the [known differences][differences].

[soon]: docs/mbedtls-compatibility.md#coming-soon
[differences]: docs/mbedtls-compatibility.md#known-differences-from-mbed-tls

wolfPSA also implements the PSA Crypto API and parts of TF-PSA-Crypto, the
crypto library of Mbed TLS 4.x. Without the Mbed TLS layer, it serves as a
PSA Crypto engine for PSA clients such as wolfSSL compiled with
`WOLFSSL_HAVE_PSA` or the Arm PSA Architecture Test Suite.
