---
repo: "al-shukran/s4"
name: "s4"
description: "Shamir's Secret Sharing Scheme -- Using Android phone, turn Bitcoin seed phrase into paper shares for family recovery."
readmeQualityOk: true
url: "https://github.com/al-shukran/s4"
language: "Kotlin"
languages: ["Kotlin", "C"]
languagePcts: [71, 22]
topics: ["airgap", "bip39", "crypto", "mnemonic", "mnemonic-phrase", "shamir-secret-sharing", "slip39", "bitcoin", "cold-wallet", "paper-wallet"]
stars: 7
forks: 0
openIssues: 12
closedIssues: 21
watchers: 2
contributors: 1
recentReleases: 0
createdAt: "2026-08-13T13:55:09Z"
lastCommitAt: "2026-12-19T15:49:38Z"
lastReleaseAt: "2026-08-28T15:30:25Z"
status: "thriving"
tags: ["hidden_gem", "under_pressure"]
healthScore: 75
undervaluedScore: 19
maintainers: ["heyaibi"]
openGraphImageUrl: "https://opengraph.githubassets.com/9b436476900a98c3cc1cf4bec7dd40139e8e43f1b4fdb0d63153f8e5f05ba8bc/al-shukran/s4"
---

# S4 — Air-gapped seed backup (Android)

S4 (Shamir's Secret Sharing Scheme) is the backup half of a personal, fully offline cold-storage setup. It turns a crypto wallet's **BIP-39 seed phrase** into **SLIP-39 mnemonic shares** — real English words you can write on paper, never hex — restores the exact seed from any T of N shares, and prints a plain-language **Recovery Guide** a beneficiary can follow decades later with no app and no crypto knowledge. Everything runs on the phone with no network access.

This tool is built for one specific deployment: a dedicated, air-gapped Motorola phone that runs **AirGap Vault** as its cold wallet and is hardened so it **factory-resets itself under coercion**. S4 is the layer that guarantees the wallet survives that reset — its paper shares are the only durable copy of the seed.

Status: **implemented and verified.** 190+ JVM unit tests (including 60+ PIN/lockout/monotonic-clock/PinStore/PinGate and 40+ stamping-session codec/store/generator tests) and 40+ instrumented tests pass against the real native crypto, and lint is clean. The non-technical user manual lives in `about.md`.
