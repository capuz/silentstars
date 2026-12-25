---
repo: "divinevideo/divine-blossom"
name: "divine-blossom"
description: "Divine Blossom - Video hosting service"
readmeQualityOk: true
url: "https://github.com/divinevideo/divine-blossom"
language: "Rust"
languages: ["Rust", "Python"]
languagePcts: [56, 26]
stars: 5
forks: 4
openIssues: 70
closedIssues: 51
watchers: 1
contributors: 12
recentReleases: 0
createdAt: "2025-12-03T10:34:57Z"
lastCommitAt: "2026-12-25T10:56:26Z"
lastReleaseAt: "2026-03-27T20:55:08Z"
status: "thriving"
tags: ["hidden_gem"]
healthScore: 87
undervaluedScore: 82
maintainers: ["rabble", "dcadenas", "hm21"]
openGraphImageUrl: "https://opengraph.githubassets.com/5c93fa4bff4e8142eb61eb47e1fc175ebf0ccc2b90cbed4d47698b3b5de77a48/divinevideo/divine-blossom"
---

# Divine Blossom

Content-addressed media storage for the [Divine](https://divine.video) platform, implementing the [Blossom](https://github.com/hzrd149/blossom) protocol for Nostr on [Fastly Compute](https://www.fastly.com/products/edge-compute). Divine Blossom serves media at `media.divine.video`: blobs are addressed by their SHA-256 hash, uploads are authorized with signed Nostr events, and video is transcoded to adaptive HLS with generated transcripts. The Fastly edge service handles retrieval, auth, and admin; heavier work (large uploads, transcoding, speech-to-text, moderation) runs in companion Cloud Run services on GCP.
