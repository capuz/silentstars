---
repo: "hyphy-void/Parcel"
name: "Parcel"
description: "End-to-end encrypted, self-hosted file sharing powered by Cloudflare."
originalDescription: "End-to-end encrypted, self-hosted file sharing powered by Cloudflare."
descriptionLang: "zh"
readmeQualityOk: true
url: "https://github.com/hyphy-void/Parcel"
homepage: "https://parcelwiki.pages.dev/"
language: "TypeScript"
languages: ["TypeScript", "JavaScript"]
languagePcts: [37, 34]
topics: ["cloudflare-d1", "cloudflare-r2", "cloudflare-workers", "end-to-end-encryption", "file-sharing", "resumable-upload", "self-hosted", "typescript"]
stars: 109
forks: 6
openIssues: 0
closedIssues: 0
watchers: 1
contributors: 1
recentReleases: 0
createdAt: "2026-10-06T19:58:37Z"
lastCommitAt: "2026-12-29T08:06:33Z"
status: "thriving"
tags: ["solo_builder"]
healthScore: 82
undervaluedScore: 25
maintainers: ["hyphy-void"]
openGraphImageUrl: "https://opengraph.githubassets.com/f79886651a238268307b4e97221bbd0fc15ae60f0f01457bea1ac0ef036801e3/hyphy-void/Parcel"
---

---

Send a large file, give the recipient a link, and set an expiry time for the share. Parcel brings end-to-end encryption, resumable uploads, and automatic cleanup into a single sharing workflow, running in your own Cloudflare account.

Files are encrypted in the sender's browser and uploaded directly to private R2. The recipient decrypts and saves them in the browser. The file key and original file name are wrapped in an encrypted envelope that the server cannot unwrap or read.

## Architecture Overview

## Operation Preview

### Create a Share

Choose a file, set the validity period, download limit, and an optional share password, then upload and create the share.

### My Shares

View storage usage and share records, open share details, and revoke shares as needed.
