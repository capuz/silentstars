---
repo: "Aster-Privacy/Aster-Mail"
name: "Aster-Mail"
description: "Cross-platform encrypted email client for Aster"
readmeQualityOk: true
url: "https://github.com/Aster-Privacy/Aster-Mail"
homepage: "https://aster.me/mail"
language: "TypeScript"
languages: ["TypeScript"]
languagePcts: [94]
topics: ["email", "encryption", "end-to-end-encryption", "privacy", "cryptography"]
stars: 160
forks: 14
openIssues: 16
closedIssues: 299
watchers: 3
contributors: 12
recentReleases: 0
createdAt: "2026-01-25T21:47:51Z"
lastCommitAt: "2026-12-29T13:37:18Z"
lastReleaseAt: "2026-06-17T20:39:57Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 99
undervaluedScore: 41
maintainers: ["findleyl", "waynekarlo", "dependabot[bot]"]
openGraphImageUrl: "https://opengraph.githubassets.com/4939f2e34d96d4dd51bf45f27a596fc936c9456669b4ead839adddeb78e187a5/Aster-Privacy/Aster-Mail"
---

Aster Mail is a free email service with open-source apps. You can send end-to-end encrypted email between Aster accounts without setting up your own keys.

You can sign up at [astermail.org](https://astermail.org). A phone number and recovery email are not required.

## How it works

**Between Aster accounts.** When your app uses the Double Ratchet, it encrypts the subject, message body, and attachments on your device. With compatible apps and keys, the X3DH handshake combines ML-KEM-768 with P-256 ECDH for post-quantum key exchange. Older sessions and OpenPGP delivery can use classical encryption. Signatures use classical algorithms such as Ed25519 and P-256 ECDSA.

**Outside Aster.** Your app can encrypt outgoing mail with OpenPGP when it has a usable public key for the recipient. You can export your OpenPGP keys for use with GPG or another compatible client. To let others find your public key, turn on WKD or keyserver publishing in **Settings** > **Encryption**. Both are off by default.
