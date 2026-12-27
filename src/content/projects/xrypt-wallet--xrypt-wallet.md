---
repo: "Xrypt-Wallet/Xrypt-Wallet"
name: "Xrypt-Wallet"
description: "Monero desktop wallet with a duress password: a two-slot vault, a decoy profile and built-in Tor. Windows, Linux and macOS. Beta, not audited."
readmeQualityOk: true
url: "https://github.com/Xrypt-Wallet/Xrypt-Wallet"
language: "C#"
languages: ["C#"]
languagePcts: [97]
topics: ["avalonia", "cryptocurrency", "csharp", "dotnet", "duress-password", "monero", "monero-wallet", "plausible-deniability", "privacy", "tor"]
stars: 150
forks: 11
openIssues: 0
closedIssues: 12
watchers: 1
contributors: 1
recentReleases: 10
createdAt: "2026-11-28T01:51:01Z"
lastCommitAt: "2026-12-27T05:58:30Z"
lastReleaseAt: "2026-12-23T02:39:15Z"
status: "newborn"
tags: ["solo_builder", "release_machine"]
healthScore: 99
undervaluedScore: 35
maintainers: ["cosdyn"]
openGraphImageUrl: "https://opengraph.githubassets.com/f9ac533a3e5bd7542d4bdb07a66504856fe747ba2e97f2287a44e966ddd78edb/Xrypt-Wallet/Xrypt-Wallet"
---

# Xrypt

Xrypt is a desktop Monero (XMR) wallet for Windows, Linux and macOS, built around a vault that holds two
profiles behind two passwords. The second password, the duress password, opens a decoy profile that cannot be
told from a real one, either from the file or from inside the decoy.

The vault is sealed with AES-256-GCM under an Argon2id key. Monero key derivation, transaction signing and proofs use the official
`monero-wallet-rpc` on loopback. Xrypt also checks address checksums locally. A built-in Tor
client, installed only after its signature verifies, carries node traffic and fails closed. Clipboard and
lookalike-address checks, and the optional Enhanced Security mode on Windows and, for memory alone, Linux, make the common wallet
malware techniques harder to use.
