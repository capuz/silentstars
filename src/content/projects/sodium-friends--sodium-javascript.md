---
repo: "sodium-friends/sodium-javascript"
name: "sodium-javascript"
description: "Pure Javascript version of sodium-native"
readmeQualityOk: true
url: "https://github.com/sodium-friends/sodium-javascript"
language: "JavaScript"
languages: ["JavaScript"]
languagePcts: [100]
stars: 93
forks: 25
openIssues: 15
closedIssues: 15
watchers: 5
contributors: 14
recentReleases: 0
createdAt: "2017-01-24T10:41:09Z"
lastCommitAt: "2026-12-04T19:58:45Z"
status: "thriving"
tags: ["hidden_gem", "legacy_hero"]
healthScore: 83
undervaluedScore: 23
maintainers: ["mafintosh"]
openGraphImageUrl: "https://opengraph.githubassets.com/f55d128ad0436680b361fbfc1ef9c6d4acb0cdebac9a6eb72a8f7ce1a0b0ef2d/sodium-friends/sodium-javascript"
---

# `sodium-javascript`

> **Warning**
>
> **This project is deprecated and no longer maintained.**
> Use [sodium-native](https://github.com/holepunchto/sodium-native) instead if you are using Node or Bare.

> WIP - a pure javascript version of [sodium-native](https://github.com/sodium-friends/sodium-native).
Based on tweetnacl

## Usage

``` js
const sodium = require('sodium-javascript')

const key = Buffer.alloc(sodium.crypto_secretbox_KEYBYTES)
const nonce = Buffer.alloc(sodium.crypto_secretbox_NONCEBYTES)

sodium.randombytes_buf(key)
sodium.randombytes_buf(nonce)

const message = Buffer.from('Hello, World!')
const cipher = Buffer.alloc(message.length + sodium.crypto_secretbox_MACBYTES)

sodium.crypto_secretbox_easy(cipher, message, nonce, key)

console.log('Encrypted:', cipher)

const plainText = Buffer.alloc(cipher.length - sodium.crypto_secretbox_MACBYTES)

sodium.crypto_secretbox_open_easy(plainText, cipher, nonce, key)

console.log('Plaintext:', plainText.toString())
```

## API

See [sodium-native](https://github.com/sodium-friends/sodium-native).
This is a work in progress so not all functions are implemented yet.
