---
repo: "dajiaji/hpke-js"
name: "hpke-js"
description: "A Hybrid Public Key Encryption (HPKE) module built on top of Web Cryptography API."
readmeQualityOk: true
url: "https://github.com/dajiaji/hpke-js"
homepage: "https://dajiaji.github.io/hpke-js/docs"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [97]
topics: ["hpke", "rfc9180", "encryption", "security", "webcrypto", "aead", "kdf", "kem", "kyber", "post-quantum"]
stars: 135
forks: 16
openIssues: 7
closedIssues: 39
watchers: 1
contributors: 11
recentReleases: 0
createdAt: "2022-05-05T23:38:42Z"
lastCommitAt: "2026-12-29T11:57:15Z"
lastReleaseAt: "2022-05-21T06:51:41Z"
status: "thriving"
tags: ["solo_builder", "funded"]
healthScore: 95
undervaluedScore: 46
maintainers: ["dajiaji", "dependabot[bot]", "DicksonWu654"]
openGraphImageUrl: "https://opengraph.githubassets.com/472328dacaa595452085da3f503ef6247d2109d881ddbd60809cdb007129bf67/dajiaji/hpke-js"
fundingLinks: ["GITHUB:https://github.com/dajiaji"]
---

A modular TypeScript <a href="https://datatracker.ietf.org/doc/html/rfc9180">Hybrid Public Key Encryption (HPKE)</a>
library and HPKE-based protocol suite
(<a href="https://datatracker.ietf.org/doc/rfc9458/">OHTTP</a>,
built on top of <a href="https://www.w3.org/TR/WebCryptoAPI/">Web Cryptography API</a>.
Works on web browsers, Node.js, Deno and various other JavaScript runtimes.

Documentation: [jsr.io](https://jsr.io/@hpke/core/doc) |
[pages (only for the latest ver.)](https://dajiaji.github.io/hpke-js/core/docs/)

For Node.js, you can install `@hpke/core` and other extensions via npm, yarn,
pnpm or jsr:

```sh
# Using npm:
npm install @hpke/core
yarn add @hpke/core
pnpm install @hpke/core
# Using jsr:
npx jsr add @hpke/core
yarn add jsr:@hpke/core
pnpm add jsr:@hpke/core
```

Following extensions can be installed in the same manner:

- `@hpke/chacha20poly1305`
- `@hpke/dhkem-x25519`
- `@hpke/dhkem-x448`
- `@hpke/dhkem-secp256k1`
- `@hpke/hybridkem-x-wing`
- `@hpke/ml-kem`
- `@hpke/hybridkem-x25519-kyber768` - deprecated

Then, you can use it as follows:
