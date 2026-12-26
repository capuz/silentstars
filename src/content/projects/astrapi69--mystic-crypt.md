---
repo: "astrapi69/mystic-crypt"
name: "mystic-crypt"
description: "Java cryptography library: AES-GCM, Ed25519, X25519, ML-KEM, ML-DSA, SLH-DSA, PEM/PKCS#8 and OpenPGP key reading, Argon2id. Requires JDK 25."
readmeQualityOk: true
url: "https://github.com/astrapi69/mystic-crypt"
homepage: "http://astrapi69.github.io/mystic-crypt/"
language: "Java"
languages: ["Java"]
languagePcts: [99]
topics: ["encryption", "decryption", "obfuscation", "pem", "der", "hashing", "java", "argon2", "cryptography", "jpms"]
stars: 13
forks: 6
openIssues: 0
closedIssues: 99
watchers: 4
contributors: 9
recentReleases: 7
createdAt: "2015-04-22T16:37:45Z"
lastCommitAt: "2026-12-26T20:38:34Z"
lastReleaseAt: "2026-11-11T17:53:44Z"
status: "thriving"
tags: ["solo_builder", "hidden_gem", "legacy_hero", "funded", "release_machine"]
healthScore: 100
undervaluedScore: 83
maintainers: ["astrapi69"]
openGraphImageUrl: "https://repository-images.githubusercontent.com/34402365/3c16e897-0f1b-4167-8525-743bcc1cb803"
fundingLinks: ["GITHUB:https://github.com/astrapi69", "LIBERAPAY:https://liberapay.com/astrapi69", "KO_FI:https://ko-fi.com/astrapi69", "CUSTOM:https://www.paypal.com/donate/?cmd=_s-xclick&hosted_button_id=MJ7V43GU2H386"]
discussionCount: 1
---

# mystic-crypt

**A modern Java cryptography library: symmetric and public-key encryption, password hashing,
digital signatures, key agreement and post-quantum cryptography, with an API you can use
correctly without being a cryptographer.**

mystic-crypt wraps the JDK's and Bouncy Castle's cryptographic primitives in small, focused classes
with safe defaults: authenticated encryption (AES-GCM, ChaCha20-Poly1305) with a fresh nonce per
call, memory-hard password hashing (Argon2id), modern elliptic-curve signatures and key agreement
(Ed25519, X25519), and the NIST post-quantum algorithms (ML-KEM, ML-DSA, SLH-DSA). You pick the
operation; the library picks parameters that are not a footgun.
