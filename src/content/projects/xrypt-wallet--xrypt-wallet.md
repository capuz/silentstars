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
stars: 17
forks: 0
openIssues: 3
closedIssues: 3
watchers: 0
contributors: 1
recentReleases: 2
createdAt: "2026-11-28T01:51:01Z"
lastCommitAt: "2026-12-03T21:15:55Z"
lastReleaseAt: "2026-12-04T02:22:07Z"
status: "newborn"
tags: ["solo_builder", "hidden_gem"]
healthScore: 84
undervaluedScore: 21
maintainers: ["cosdyn"]
openGraphImageUrl: "https://opengraph.githubassets.com/cee578064133eaf7113ae875b128b7558f14c226032139875efdb07095818cee/Xrypt-Wallet/Xrypt-Wallet"
---

# Xrypt

Xrypt is a desktop Monero (XMR) wallet for Windows, Linux and macOS, built around a vault that holds two
profiles behind two passwords. The second password, the duress password, opens a decoy profile that cannot be
told from a real one, either from the file or from inside the decoy.

The vault is sealed with AES-256-GCM under an Argon2id key. All Monero cryptography is done by the official
`monero-wallet-rpc`, which Xrypt drives over a loopback connection and never reimplements. A built-in Tor
client, installed only after its signature verifies, carries node traffic and fails closed. Clipboard and
lookalike-address checks, and the optional Enhanced Security mode on Windows, make the common wallet malware
techniques harder to use.

Xrypt is a beta, unaudited release. None of its protections replaces a strong, unique vault password, a seed kept offline,
and a computer that is free of malware. A stolen vault with a weak password can be guessed offline, and a
misconfigured setup protects less than it appears to. [SECURITY.md](https://github.com/Xrypt-Wallet/Xrypt-Wallet/blob/HEAD/SECURITY.md) describes each protection and
where it stops.
