---
repo: "Miracle656/veil"
name: "veil"
description: "A passkey-powered smart wallet on the Stellar Soroban blockchain."
readmeQualityOk: true
url: "https://github.com/Miracle656/veil"
homepage: "https://www.useveilapp.xyz/"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [87]
stars: 14
forks: 207
openIssues: 170
closedIssues: 510
watchers: 0
contributors: 173
recentReleases: 10
createdAt: "2026-03-13T11:14:21Z"
lastCommitAt: "2026-11-28T12:10:13Z"
lastReleaseAt: "2026-11-05T10:19:42Z"
status: "thriving"
tags: ["needs_contributors", "hidden_gem", "release_machine", "fork_magnet"]
healthScore: 91
undervaluedScore: 77
maintainers: ["Miracle656", "Ahbiz", "Anambraboi-1"]
openGraphImageUrl: "https://opengraph.githubassets.com/0fa6c7918a3cd77d0a12f213dc716a549f9e45ee50b55bac471cbe3f3afe28c0/Miracle656/veil"
---

# Veil

A passkey-powered smart wallet on the Stellar Soroban blockchain. Users authenticate with their device biometrics (Face ID, fingerprint, Windows Hello) instead of seed phrases or private keys.

## Live on Stellar mainnet

Veil's contracts are deployed and transacting on Stellar **mainnet**, not only testnet.

| | |
| --- | --- |
| Factory contract | [`CCZ3JLRESNLDADGXWNEH4YQ4NXUUAHRJNCWZHYG6QB4KTDYHOH6OQ7BK`](https://stellar.expert/explorer/public/contract/CCZ3JLRESNLDADGXWNEH4YQ4NXUUAHRJNCWZHYG6QB4KTDYHOH6OQ7BK) |
| Passkey-authorized payment | [`626e110b61b709afb2d85c14517e7678b95b07e4d49c34a6caff8ee51148ebcc`](https://stellar.expert/explorer/public/tx/626e110b61b709afb2d85c14517e7678b95b07e4d49c34a6caff8ee51148ebcc) — a WebAuthn assertion verified on-chain by `__check_auth` |
| Soroswap aggregator swap | [`5e29e3d8cdd27ba25f510e5dbf412e9e6592dabdf761508266a8752bfd096f4f`](https://stellar.expert/explorer/public/tx/5e29e3d8cdd27ba25f510e5dbf412e9e6592dabdf761508266a8752bfd096f4f) — 1 XLM to Circle USDC through a live third-party DEX |
| Web wallet | [app.useveilapp.xyz](https://app.useveilapp.xyz) — passkeys bound to an owned domain, not a preview host |
