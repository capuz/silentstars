---
repo: "ysmood/whisper"
name: "whisper"
description: "A simple lib and tool to encrypt, decrypt data with Public-key cryptography."
readmeQualityOk: true
url: "https://github.com/ysmood/whisper"
homepage: "https://pkg.go.dev/github.com/ysmood/whisper/lib"
language: "Go"
languages: ["Go"]
languagePcts: [100]
topics: ["cli", "ecc", "encryption", "cryptography", "decryption", "security", "public-key-cryptography", "rsa"]
stars: 53
forks: 0
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 2
recentReleases: 0
createdAt: "2023-06-12T17:41:29Z"
lastCommitAt: "2026-12-14T19:55:59Z"
lastReleaseAt: "2023-12-26T07:52:40Z"
status: "thriving"
tags: ["hidden_gem", "funded"]
healthScore: 55
undervaluedScore: 27
maintainers: ["ysmood"]
openGraphImageUrl: "https://opengraph.githubassets.com/da288cfda22b057793b540c3a7337e8ac5da28bcaa58c72ba799db68687d005a/ysmood/whisper"
fundingLinks: ["GITHUB:https://github.com/ysmood"]
discussionCount: 1
---

# Overview

A simple lib to encrypt, decrypt data with [Public-key cryptography](https://en.wikipedia.org/wiki/Public-key_cryptography).
Now [ED25519](https://en.wikipedia.org/wiki/EdDSA#Ed25519), [ECDSA](https://en.wikipedia.org/wiki/Elliptic_Curve_Digital_Signature_Algorithm),
and [RSA](https://github.com/ysmood/whisper/blob/HEAD/<https://en.wikipedia.org/wiki/RSA_(cryptosystem)>) are supported.

Features:

- Use the existing ssh key pairs and github public key url, no need to generate new key pair.
- Auto find the right key to decrypt.
- Encrypt data for multiple recipients.
- [ssh-agent](https://en.wikipedia.org/wiki/Ssh-agent) like server to cache the private key passphrase.
- Optional signing for integrity check.
- Lower overhead and small wire format.
- Streamlined design for large file encryption.

## CLI tool

### Installation

Use it as [lib](https://pkg.go.dev/github.com/ysmood/whisper/lib) or CLI tool.

Go to the [release page](https://github.com/ysmood/whisper/releases) to download the CLI binary.

If you have golang installed:

```bash
go install github.com/ysmood/whisper@latest
```
